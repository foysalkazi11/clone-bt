import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { validateToken, isTokenExpiringSoon } from "utils/auth/tokenValidation";
import { attemptTokenRefresh } from "utils/auth/tokenRefresh";
import { fetchAuthSession } from "aws-amplify/auth";

interface UseTokenExpirationMonitorProps {
  onTokenExpired?: () => void;
  onTokenRefreshed?: (newTokens: any) => void;
  checkInterval?: number; // in milliseconds - fallback if dynamic calculation fails
  enableAutoRefresh?: boolean; // whether to attempt token refresh before logout
  enableDynamicTiming?: boolean; // whether to use dynamic timing based on token expiry
}

export const useTokenExpirationMonitor = ({
  onTokenExpired,
  onTokenRefreshed,
  checkInterval = 30000, // 30 seconds default - fallback
  enableAutoRefresh = true, // enable auto refresh by default
  enableDynamicTiming = true, // enable dynamic timing by default
}: UseTokenExpirationMonitorProps = {}) => {
  const router = useRouter();
  const { tenant } = useParams<{ tenant: string }>();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isCheckingRef = useRef(false);
  const lastCheckTimeRef = useRef(0);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Calculate optimal check interval based on token expiration time
   */
  const calculateOptimalCheckInterval = useCallback((tokenExp: number): number => {
    const currentTime = Math.floor(Date.now() / 1000);
    const timeUntilExpiry = tokenExp - currentTime;
    
    console.log(`🕐 Token expires in ${Math.floor(timeUntilExpiry / 60)} minutes (${timeUntilExpiry} seconds)`);
    
    // Return appropriate interval based on remaining time
    if (timeUntilExpiry > 3600) {        // > 1 hour
      console.log("⏰ Setting check interval to 5 minutes (token fresh)");
      return 300000;                     // 5 minutes
    } else if (timeUntilExpiry > 1800) { // > 30 minutes
      console.log("⏰ Setting check interval to 2 minutes (token good)");
      return 120000;                     // 2 minutes
    } else if (timeUntilExpiry > 600) {  // > 10 minutes
      console.log("⏰ Setting check interval to 1 minute (token aging)");
      return 60000;                      // 1 minute
    } else if (timeUntilExpiry > 300) {  // > 5 minutes
      console.log("⏰ Setting check interval to 30 seconds (token expiring soon)");
      return 30000;                      // 30 seconds
    } else {                             // < 5 minutes
      console.log("⏰ Setting check interval to 15 seconds (token critical)");
      return 15000;                      // 15 seconds
    }
  }, []);

  /**
   * Get current token expiration time
   */
  const getTokenExpiration = useCallback(async (): Promise<number | null> => {
    try {
      const session = await fetchAuthSession();
      const tokenExp = session?.tokens?.idToken?.payload?.exp as number;
      
      if (tokenExp) {
        const expiryDate = new Date(tokenExp * 1000);
        console.log(`🕐 Token expires at: ${expiryDate.toLocaleString()}`);
        return tokenExp;
      }
      return null;
    } catch (error) {
      console.error("Error getting token expiration:", error);
      return null;
    }
  }, []);

  /**
   * Update the check interval dynamically
   */
  const updateCheckInterval = useCallback(async () => {
    if (!enableDynamicTiming) return;
    
    const tokenExp = await getTokenExpiration();
    if (tokenExp) {
      const newInterval = calculateOptimalCheckInterval(tokenExp);
      
      // Clear existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      
      // Set new interval
      intervalRef.current = setInterval(checkTokenValidity, newInterval);
      console.log(`🔄 Updated check interval to ${newInterval / 1000} seconds`);
    }
  }, [enableDynamicTiming, getTokenExpiration, calculateOptimalCheckInterval]);

  const checkTokenValidity = useCallback(async () => {
    if (isCheckingRef.current) return;
    
    // Debounce rapid successive calls (minimum 5 seconds between checks)
    const now = Date.now();
    const timeSinceLastCheck = now - lastCheckTimeRef.current;
    if (timeSinceLastCheck < 5000) {
      console.log("🔄 Token check debounced (too soon since last check)");
      return;
    }
    
    try {
      isCheckingRef.current = true;
      lastCheckTimeRef.current = now;
      
      // Use the utility function to validate the token
      const tokenValidation = await validateToken();
      
      if (!tokenValidation.isValid || tokenValidation.isExpired) {
        console.log("🔒 Token expired or invalid");
        
        // Try to refresh token if auto refresh is enabled
        if (enableAutoRefresh) {
          console.log("🔄 Attempting token refresh before logout...");
          const refreshSuccess = await attemptTokenRefresh(
            (newTokens) => {
              console.log("✅ Token refreshed successfully");
              onTokenRefreshed?.(newTokens);
              // Update check interval with new token expiration
              updateCheckInterval();
            },
            () => {
              console.log("❌ Token refresh failed, triggering logout");
              onTokenExpired?.();
            }
          );
          
          if (refreshSuccess) {
            return true; // Token was refreshed successfully
          }
        } else {
          onTokenExpired?.();
        }
        return false;
      }

      // Check if token is expiring soon (within 5 minutes)
      const isExpiringSoon = await isTokenExpiringSoon(300);
      if (isExpiringSoon) {
        console.log("🔒 Token expires soon");
        
        // Try to refresh token if auto refresh is enabled
        if (enableAutoRefresh) {
          console.log("🔄 Attempting token refresh before expiry...");
          const refreshSuccess = await attemptTokenRefresh(
            (newTokens) => {
              console.log("✅ Token refreshed successfully before expiry");
              onTokenRefreshed?.(newTokens);
              // Update check interval with new token expiration
              updateCheckInterval();
            },
            () => {
              console.log("❌ Token refresh failed, triggering logout");
              onTokenExpired?.();
            }
          );
          
          if (refreshSuccess) {
            return true; // Token was refreshed successfully
          }
        } else {
          onTokenExpired?.();
        }
        return false;
      }

      return true;
    } catch (error) {
      console.error("Error checking token validity:", error);
      // If we can't check the token, assume it's invalid
      onTokenExpired?.();
      return false;
    } finally {
      isCheckingRef.current = false;
    }
  }, [onTokenExpired]);

  const handleWindowFocus = useCallback(() => {
    console.log("🔄 Window focused, scheduling token check");
    
    // Clear any existing timeout
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    
    // Debounce the check by 1 second
    debounceTimeoutRef.current = setTimeout(() => {
      checkTokenValidity();
    }, 1000);
  }, [checkTokenValidity]);

  const handleVisibilityChange = useCallback(() => {
    if (!document.hidden) {
      console.log("🔄 Tab became visible, scheduling token check");
      
      // Clear any existing timeout
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      
      // Debounce the check by 1 second
      debounceTimeoutRef.current = setTimeout(() => {
        checkTokenValidity();
      }, 1000);
    }
  }, [checkTokenValidity]);

  useEffect(() => {
    const initializeTokenMonitoring = async () => {
      // Set up event listeners for window focus and visibility changes
      window.addEventListener("focus", handleWindowFocus);
      window.addEventListener("visibilitychange", handleVisibilityChange);

      // Initial check
      await checkTokenValidity();

      // Set up periodic token checking with dynamic timing
      if (enableDynamicTiming) {
        await updateCheckInterval();
      } else {
        // Use fallback interval if dynamic timing is disabled
        intervalRef.current = setInterval(checkTokenValidity, checkInterval);
        console.log(`🔄 Using fixed check interval: ${checkInterval / 1000} seconds`);
      }
    };

    initializeTokenMonitoring();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
      window.removeEventListener("focus", handleWindowFocus);
      window.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [checkTokenValidity, handleWindowFocus, handleVisibilityChange, checkInterval, enableDynamicTiming, updateCheckInterval]);

  return {
    checkTokenValidity,
  };
};
