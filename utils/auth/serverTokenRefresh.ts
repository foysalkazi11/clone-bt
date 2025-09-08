import { fetchAuthSession } from "aws-amplify/auth/server";
import { runWithAmplifyServerContext } from "library/amplify";
import { cookies } from "next/headers";

// Simple server-side lock to prevent multiple refresh attempts
let serverRefreshInProgress = false;
let serverRefreshPromise: Promise<ServerTokenRefreshResult> | null = null;

export interface ServerTokenRefreshResult {
  success: boolean;
  newTokens?: any;
  error?: string;
}

/**
 * Server-side token refresh for middleware
 * Attempts to refresh the current authentication tokens using Cognito refresh token
 * @returns Promise<ServerTokenRefreshResult>
 */
export async function refreshTokensServer(): Promise<ServerTokenRefreshResult> {
  // If refresh is already in progress, return the existing promise
  if (serverRefreshInProgress && serverRefreshPromise) {
    console.log("🔄 Server: Token refresh already in progress, waiting for result...");
    return serverRefreshPromise;
  }

  // Start new refresh operation
  serverRefreshInProgress = true;
  console.log("🔄 Server: Starting token refresh...");

  serverRefreshPromise = (async (): Promise<ServerTokenRefreshResult> => {
    try {
      // Use server-side context for token refresh with proper cookies
      const session = await runWithAmplifyServerContext({
        nextServerContext: { cookies },
        operation: (contextSpec) => fetchAuthSession(contextSpec, { forceRefresh: true }),
      });
      
      // Check if we got valid tokens
      const hasValidTokens = 
        session?.tokens?.idToken !== undefined &&
        session?.tokens?.accessToken !== undefined;

      if (hasValidTokens) {
        console.log("✅ Server: Tokens refreshed successfully");
        return {
          success: true,
          newTokens: session.tokens,
        };
      } else {
        console.log("❌ Server: Token refresh failed - no valid tokens returned");
        return {
          success: false,
          error: "No valid tokens returned after refresh",
        };
      }
    } catch (error) {
      console.error("❌ Server: Token refresh failed:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error during token refresh",
      };
    } finally {
      // Reset lock state
      serverRefreshInProgress = false;
      serverRefreshPromise = null;
    }
  })();

  return serverRefreshPromise;
}

/**
 * Server-side token validation
 * @returns Promise<boolean>
 */
export async function validateTokenServer(): Promise<boolean> {
  try {
    const session = await runWithAmplifyServerContext({
      nextServerContext: { cookies },
      operation: (contextSpec) => fetchAuthSession(contextSpec),
    });
    
    // Check if tokens exist and are valid
    const hasValidTokens = 
      session?.tokens?.idToken !== undefined &&
      session?.tokens?.accessToken !== undefined;

    if (!hasValidTokens) {
      return false;
    }

    // Check token expiration
    const idToken = session.tokens?.idToken;
    if (idToken) {
      const payload = idToken.payload;
      const exp = payload.exp;
      const currentTime = Math.floor(Date.now() / 1000);
      
      if (exp) {
        const timeUntilExpiry = exp - currentTime;
        return timeUntilExpiry > 0; // Token is valid if it hasn't expired
      }
    }

    // If we can't determine expiration, assume it's valid
    return true;
  } catch (error) {
    console.error("Error validating token on server:", error);
    return false;
  }
}
