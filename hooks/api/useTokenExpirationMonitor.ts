import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { attemptTokenRefresh } from "utils/auth/tokenRefresh";
// fetchAuthSession is now dynamically imported where needed

interface UseTokenExpirationMonitorProps {
  onTokenExpired?: () => void;
  onTokenRefreshed?: (newTokens: any) => void;
  checkInterval?: number; // in milliseconds - fallback if dynamic calculation fails
  enableAutoRefresh?: boolean; // whether to attempt token refresh before logout
  enableDynamicTiming?: boolean; // whether to use dynamic timing based on token expiry
  enabled?: boolean; // whether to enable token monitoring at all (default: true)
}

export const useTokenExpirationMonitor = ({
  onTokenExpired,
  onTokenRefreshed,
  checkInterval = 30000, // 30 seconds default - fallback
  enableAutoRefresh = true, // enable auto refresh by default
  enableDynamicTiming = true, // enable dynamic timing by default
  enabled = true, // enable monitoring by default
}: UseTokenExpirationMonitorProps = {}) => {
  const router = useRouter();
  const { tenant } = useParams<{ tenant: string }>();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const isCheckingRef = useRef(false);
  const lastCheckTimeRef = useRef(0);
  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Calculate optimal check interval based on token expiration time
   * Pure 20% of remaining token lifetime - no artificial boundaries
   */
  const calculateOptimalCheckInterval = useCallback((tokenExp: number): number => {
    const currentTime = Math.floor(Date.now() / 1000);
    const timeUntilExpiry = tokenExp - currentTime;
    
    if (timeUntilExpiry <= 0) {
      return 1000; // 1 second
    }
    
    // Pure 20% of remaining time
    const optimalInterval = Math.floor(timeUntilExpiry * 0.2 * 1000); // Convert to milliseconds
    
    return optimalInterval;
  }, []);

  // Removed getTokenExpiration function - now using TokenCacheManager.getTokenInfo()

  const checkTokenValidity = useCallback(async () => {
    if (isCheckingRef.current) return;
    
    // Debounce rapid successive calls (minimum 5 seconds between checks)
    const now = Date.now();
    const timeSinceLastCheck = now - lastCheckTimeRef.current;
    if (timeSinceLastCheck < 5000) {
      return;
    }
    
    // Run token checks in background without blocking UI
    Promise.resolve().then(async () => {
      try {
        isCheckingRef.current = true;
        lastCheckTimeRef.current = now;
        
        // Use TokenCacheManager for smarter token checking
        const { TokenCacheManager } = await import("utils/auth/tokenCacheManager");
        const { fetchAuthSession } = await import("aws-amplify/auth");
        
        // Get current session to initialize cache manager
        const session = await fetchAuthSession();
        const currentToken = session?.tokens?.idToken?.toString() || '';
        const tokenCache = new TokenCacheManager(currentToken);
        const tokenInfo = tokenCache.getTokenInfo();
        
        if (tokenInfo.isExpired) {
          // Try to refresh token if auto refresh is enabled
          if (enableAutoRefresh) {
            // Run refresh in background without blocking
            attemptTokenRefresh(
              (newTokens) => {
                onTokenRefreshed?.(newTokens);
                // Update check interval with new token expiration
                updateCheckInterval();
              },
              () => {
                onTokenExpired?.();
              }
            ).catch((error) => {
              onTokenExpired?.();
            });
          } else {
            onTokenExpired?.();
          }
          return false;
        }

        // Check if token is expiring soon (within 5 minutes)
        if (tokenInfo.isExpiringSoon) {
          // Try to refresh token if auto refresh is enabled
          if (enableAutoRefresh) {
            // Run refresh in background without blocking
            attemptTokenRefresh(
              (newTokens) => {
                onTokenRefreshed?.(newTokens);
                // Update check interval with new token expiration
                updateCheckInterval();
              },
              () => {
                // Don't immediately logout for proactive refresh failures
              }
            ).catch((error) => {
              // Silent error for proactive refresh
            });
          }
          return false;
        }

        return true;
      } catch (error) {
        // If we can't check the token, assume it's invalid
        onTokenExpired?.();
        return false;
      } finally {
        isCheckingRef.current = false;
      }
    });
  }, [onTokenExpired]);

  /**
   * Update the check interval dynamically
   */
  const updateCheckInterval = useCallback(async () => {
    if (!enableDynamicTiming) return;
    
    try {
      // Use TokenCacheManager for consistent token handling
      const { TokenCacheManager } = await import("utils/auth/tokenCacheManager");
      const { fetchAuthSession } = await import("aws-amplify/auth");
      
      // Get current session to initialize cache manager
      const session = await fetchAuthSession();
      const currentToken = session?.tokens?.idToken?.toString() || '';
      
      if (!currentToken) {
        return;
      }
      
      const tokenCache = new TokenCacheManager(currentToken);
      const tokenInfo = tokenCache.getTokenInfo();
      
      if (tokenInfo.expiresAt) {
        const newInterval = calculateOptimalCheckInterval(tokenInfo.expiresAt);
        
        // Clear existing interval
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        
        // Set new interval
        intervalRef.current = setInterval(checkTokenValidity, newInterval);
      }
    } catch (error) {
      // Fallback to default interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      intervalRef.current = setInterval(checkTokenValidity, checkInterval);
    }
  }, [enableDynamicTiming, calculateOptimalCheckInterval, checkInterval, checkTokenValidity]);

  const handleWindowFocus = useCallback(() => {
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
    // Only initialize monitoring if enabled
    if (!enabled) {
      return;
    }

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
  }, [enabled, checkTokenValidity, handleWindowFocus, handleVisibilityChange, checkInterval, enableDynamicTiming, updateCheckInterval]);

  return {
    checkTokenValidity,
  };
};
