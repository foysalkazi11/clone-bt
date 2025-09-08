import { fetchAuthSession } from "aws-amplify/auth";

export interface TokenValidationResult {
  isValid: boolean;
  isExpired: boolean;
  expiresAt?: number;
  timeUntilExpiry?: number; // in seconds
}

/**
 * Validates the current authentication token
 * @returns Promise<TokenValidationResult>
 */
export async function validateToken(): Promise<TokenValidationResult> {
  try {
    const session = await fetchAuthSession();
    
    // Check if tokens exist
    const hasValidTokens = 
      session?.tokens?.idToken !== undefined &&
      session?.tokens?.accessToken !== undefined;

    if (!hasValidTokens) {
      return {
        isValid: false,
        isExpired: true,
      };
    }

    // Check token expiration
    const idToken = session.tokens?.idToken;
    if (idToken) {
      const payload = idToken.payload;
      const exp = payload.exp;
      const currentTime = Math.floor(Date.now() / 1000);
      
      if (exp) {
        const timeUntilExpiry = exp - currentTime;
        const isExpired = timeUntilExpiry <= 0;
        
        return {
          isValid: !isExpired,
          isExpired,
          expiresAt: exp,
          timeUntilExpiry: Math.max(0, timeUntilExpiry),
        };
      }
    }

    // If we can't determine expiration, assume it's valid
    return {
      isValid: true,
      isExpired: false,
    };
  } catch (error) {
    console.error("Error validating token:", error);
    return {
      isValid: false,
      isExpired: true,
    };
  }
}

/**
 * Checks if the token will expire within the specified time window
 * @param timeWindowSeconds - Time window in seconds (default: 300 = 5 minutes)
 * @returns Promise<boolean>
 */
export async function isTokenExpiringSoon(timeWindowSeconds: number = 300): Promise<boolean> {
  const validation = await validateToken();
  
  if (!validation.isValid || validation.isExpired) {
    return true;
  }
  
  return (validation.timeUntilExpiry || 0) <= timeWindowSeconds;
}

/**
 * Formats time until expiry in a human-readable format
 * @param seconds - Seconds until expiry
 * @returns string
 */
export function formatTimeUntilExpiry(seconds: number): string {
  if (seconds <= 0) return "Expired";
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${remainingSeconds}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  } else {
    return `${remainingSeconds}s`;
  }
}
