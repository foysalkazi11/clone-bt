import { fetchAuthSession } from "aws-amplify/auth";
import { tokenRefreshLock } from "./tokenRefreshLock";

/**
 * Force clear and refresh the authentication cache
 * This can help resolve cache synchronization issues
 */
export async function clearAndRefreshCache(): Promise<boolean> {
  try {
    console.log("🔄 Clearing and refreshing authentication cache...");
    
    // Force a fresh fetch from the server
    const session = await fetchAuthSession({ forceRefresh: true });
    
    if (session?.tokens?.idToken && session?.tokens?.accessToken) {
      console.log("✅ Cache cleared and refreshed successfully");
      return true;
    } else {
      console.log("❌ Failed to clear and refresh cache");
      return false;
    }
  } catch (error) {
    console.error("❌ Error clearing and refreshing cache:", error);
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
    console.log("🔄 Attempting to refresh tokens...");
    
    // Force refresh the session - this will use the refresh token
    const session = await fetchAuthSession({ forceRefresh: true });
    
    // Check if we got valid tokens
    const hasValidTokens = 
      session?.tokens?.idToken !== undefined &&
      session?.tokens?.accessToken !== undefined;

    if (hasValidTokens) {
      console.log("✅ Tokens refreshed successfully");
      
      // Verify the tokens are actually updated in cache by fetching again
      const verifySession = await fetchAuthSession();
      const tokensMatch = 
        verifySession?.tokens?.idToken?.toString() === session.tokens?.idToken?.toString() &&
        verifySession?.tokens?.accessToken?.toString() === session.tokens?.accessToken?.toString();
      
      if (tokensMatch) {
        console.log("✅ Token cache updated successfully");
      } else {
        console.warn("⚠️ Token cache may not be properly updated");
      }
      
      return {
        success: true,
        newTokens: session.tokens,
      };
    } else {
      console.log("❌ Token refresh failed - no valid tokens returned");
      return {
        success: false,
        error: "No valid tokens returned after refresh",
      };
    }
  } catch (error) {
    console.error("❌ Token refresh failed:", error);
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
    console.error("Error checking refresh token:", error);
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
    // First check if we have a valid refresh token
    const hasRefresh = await hasValidRefreshToken();
    
    if (!hasRefresh) {
      console.log("❌ No valid refresh token available");
      onRefreshFailure?.();
      return false;
    }

    // Use lock protection to prevent multiple simultaneous refresh attempts
    const refreshResult = await tokenRefreshLock.attemptRefresh(
      refreshTokens,
      onRefreshSuccess,
      onRefreshFailure
    );

    // If refresh succeeded but we want to ensure cache is properly updated
    if (refreshResult) {
      // Verify cache is updated by attempting a fresh fetch
      try {
        const verifySession = await fetchAuthSession();
        if (!verifySession?.tokens?.idToken || !verifySession?.tokens?.accessToken) {
          console.warn("⚠️ Cache verification failed, attempting cache refresh...");
          await clearAndRefreshCache();
        }
      } catch (error) {
        console.warn("⚠️ Cache verification error:", error);
      }
    }

    return refreshResult;
  } catch (error) {
    console.error("❌ Error during token refresh attempt:", error);
    onRefreshFailure?.();
    return false;
  }
}
