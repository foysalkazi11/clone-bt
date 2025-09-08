/**
 * Token Refresh Lock
 * 
 * Prevents multiple simultaneous token refresh attempts
 * This ensures only one refresh operation happens at a time
 */

class TokenRefreshLock {
  private isRefreshing = false;
  private refreshPromise: Promise<any> | null = null;
  private refreshCallbacks: Array<{
    onSuccess?: (tokens: any) => void;
    onFailure?: () => void;
  }> = [];

  /**
   * Attempts to refresh tokens with lock protection
   * If a refresh is already in progress, queues the callback
   */
  async attemptRefresh(
    refreshFn: () => Promise<any>,
    onSuccess?: (tokens: any) => void,
    onFailure?: () => void
  ): Promise<boolean> {
    // If already refreshing, queue the callback
    if (this.isRefreshing && this.refreshPromise) {
      console.log("🔄 Token refresh already in progress, queuing callback");
      this.refreshCallbacks.push({ onSuccess, onFailure });
      
      try {
        const result = await this.refreshPromise;
        if (result.success) {
          onSuccess?.(result.newTokens);
          return true;
        } else {
          onFailure?.();
          return false;
        }
      } catch (error) {
        onFailure?.();
        return false;
      }
    }

    // Start new refresh operation
    this.isRefreshing = true;
    this.refreshCallbacks = [{ onSuccess, onFailure }];

    console.log("🔄 Starting token refresh with lock protection");

    this.refreshPromise = refreshFn()
      .then((result) => {
        console.log("✅ Token refresh completed, notifying all callbacks");
        
        // Notify all queued callbacks
        this.refreshCallbacks.forEach(callback => {
          if (result.success) {
            callback.onSuccess?.(result.newTokens);
          } else {
            callback.onFailure?.();
          }
        });

        return result;
      })
      .catch((error) => {
        console.error("❌ Token refresh failed, notifying all callbacks");
        
        // Notify all queued callbacks of failure
        this.refreshCallbacks.forEach(callback => {
          callback.onFailure?.();
        });

        throw error;
      })
      .finally(() => {
        // Reset lock state
        this.isRefreshing = false;
        this.refreshPromise = null;
        this.refreshCallbacks = [];
      });

    try {
      const result = await this.refreshPromise;
      return result.success;
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if a refresh is currently in progress
   */
  isRefreshInProgress(): boolean {
    return this.isRefreshing;
  }

  /**
   * Get the current refresh promise (if any)
   */
  getCurrentRefreshPromise(): Promise<any> | null {
    return this.refreshPromise;
  }
}

// Export singleton instance
export const tokenRefreshLock = new TokenRefreshLock();
