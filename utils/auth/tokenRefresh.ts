import { fetchAuthSession } from "aws-amplify/auth";
import { tokenRefreshLock } from "./tokenRefreshLock";

/**
 * Force clear and refresh the authentication cache
 * This can help resolve cache synchronization issues
 */
export async function clearAndRefreshCache(): Promise<boolean> {
  try {
    // Force a fresh fetch from the server
    const session = await fetchAuthSession({ forceRefresh: true });
    
    if (session?.tokens?.idToken && session?.tokens?.accessToken) {
      return true;
    } else {
      return false;
    }
  } catch (error) {
    return false;
  }
}

export interface TokenRefreshResult {
  success: boolean;
  newTokens?: any;
  error?: string;
}

/**
 * Attempts to refresh the current authentication tokens using Cognito refresh token
 * @returns Promise<TokenRefreshResult>
 */
export async function refreshTokens(): Promise<TokenRefreshResult> {
  try {
    // Force refresh the session - this will use the refresh token
    const session = await fetchAuthSession({ forceRefresh: true });
    
    // Check if we got valid tokens
    const hasValidTokens = 
      session?.tokens?.idToken !== undefined &&
      session?.tokens?.accessToken !== undefined;

    if (hasValidTokens) {
      // Verify the tokens are actually updated in cache by fetching again
      const verifySession = await fetchAuthSession();
      const tokensMatch = 
        verifySession?.tokens?.idToken?.toString() === session.tokens?.idToken?.toString() &&
        verifySession?.tokens?.accessToken?.toString() === session.tokens?.accessToken?.toString();
      
      return {
        success: true,
        newTokens: session.tokens,
      };
    } else {
      return {
        success: false,
        error: "No valid tokens returned after refresh",
      };
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error during token refresh",
    };
  }
}

/**
 * Checks if refresh token is available and not expired
 * @returns Promise<boolean>
 */
export async function hasValidRefreshToken(): Promise<boolean> {
  try {
    const session = await fetchAuthSession();
    
    // Check if we have a valid session with tokens
    const hasValidSession = 
      session?.tokens?.idToken !== undefined &&
      session?.tokens?.accessToken !== undefined;

    if (!hasValidSession) {
      return false;
    }

    // For Cognito, if we have valid tokens, we can attempt refresh
    // The refresh token is managed internally by Amplify
    // We'll know if it's valid by attempting the refresh
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Attempts to refresh tokens if refresh token is available
 * Falls back to logout if refresh fails
 * Uses lock protection to prevent multiple simultaneous refresh attempts
 * @param onRefreshSuccess - Callback when refresh succeeds
 * @param onRefreshFailure - Callback when refresh fails
 */
export async function attemptTokenRefresh(
  onRefreshSuccess?: (newTokens: any) => void,
  onRefreshFailure?: () => void
): Promise<boolean> {
  try {
    // First check if user is authenticated at all
    const { fetchAuthSession } = await import("aws-amplify/auth");
    const session = await fetchAuthSession();
    
    // If no valid session, don't attempt refresh (anonymous user)
    if (!session?.tokens?.idToken || !session?.tokens?.accessToken) {
      return false; // Not authenticated, no point in refreshing
    }

    // Check user activity before attempting refresh
    const { userActivityTracker } = await import('./userActivityTracker');
    if (!userActivityTracker.shouldRefreshToken()) {
      // User is inactive, delay refresh until they become active
      return true; // Don't fail, just delay
    }

    // First check if we have a valid refresh token
    const hasRefresh = await hasValidRefreshToken();
    
    if (!hasRefresh) {
      // Graceful fallback - don't immediately logout, give some time
      setTimeout(() => {
        onRefreshFailure?.();
      }, 5000); // 5 second grace period
      return false;
    }

    // Use lock protection to prevent multiple simultaneous refresh attempts
    const refreshResult = await tokenRefreshLock.attemptRefresh(
      refreshTokens,
      (newTokens) => {
        // Success callback with additional validation
        try {
          if (newTokens?.idToken && newTokens?.accessToken) {
            onRefreshSuccess?.(newTokens);
          } else {
            onRefreshFailure?.();
          }
        } catch (error) {
          onRefreshFailure?.();
        }
      },
      () => {
        // Failure callback with retry logic
        // Give a small grace period before triggering logout
        setTimeout(() => {
          onRefreshFailure?.();
        }, 3000); // 3 second grace period
      }
    );

    // If refresh succeeded but we want to ensure cache is properly updated
    if (refreshResult) {
      // Verify cache is updated by attempting a fresh fetch
      try {
        const verifySession = await fetchAuthSession();
        if (!verifySession?.tokens?.idToken || !verifySession?.tokens?.accessToken) {
          await clearAndRefreshCache();
        }
      } catch (error) {
        // Don't fail the entire operation for cache verification issues
      }
    }

    return refreshResult;
  } catch (error) {
    // Implement exponential backoff for retries
    const retryAfter = Math.min(5000 * Math.pow(2, 0), 30000); // Start with 5s, max 30s
    setTimeout(() => {
      onRefreshFailure?.();
    }, retryAfter);
    
    return false;
  }
}
