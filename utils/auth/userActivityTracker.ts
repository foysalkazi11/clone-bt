/**
 * User Activity Tracker
 * 
 * Tracks user activity to optimize token refresh behavior.
 * Only refresh tokens when user is actually active.
 */

class UserActivityTracker {
  private lastActivity = Date.now();
  private readonly INACTIVITY_THRESHOLD = 15 * 60 * 1000; // 15 minutes
  private activityListeners: (() => void)[] = [];
  private isInitialized = false;
  private isEnabled = false;

  constructor() {
    // Don't auto-initialize - wait for explicit enablement
  }

  /**
   * Enable activity tracking (call when user logs in)
   */
  enable() {
    if (!this.isEnabled && typeof window !== 'undefined') {
      this.isEnabled = true;
      this.lastActivity = Date.now();
      this.initializeActivityListeners();
    }
  }

  /**
   * Disable activity tracking (call when user logs out)
   */
  disable() {
    if (this.isEnabled && typeof window !== 'undefined') {
      this.isEnabled = false;
      this.cleanup();
    }
  }

  private initializeActivityListeners() {
    if (this.isInitialized) return;
    
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    this.updateActivity = () => {
      if (!this.isEnabled) return;
      this.lastActivity = Date.now();
      this.notifyActivityListeners();
    };

    events.forEach(event => {
      document.addEventListener(event, this.updateActivity!, { passive: true });
    });

    // Also listen for visibility changes
    this.handleVisibilityChange = () => {
      if (!this.isEnabled || document.hidden) return;
      this.lastActivity = Date.now();
      this.notifyActivityListeners();
    };
    
    document.addEventListener('visibilitychange', this.handleVisibilityChange!);
    this.isInitialized = true;
  }

  private updateActivity: (() => void) | null = null;
  private handleVisibilityChange: (() => void) | null = null;

  private cleanup() {
    if (!this.isInitialized) return;
    
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    if (this.updateActivity) {
      events.forEach(event => {
        document.removeEventListener(event, this.updateActivity!);
      });
    }

    if (this.handleVisibilityChange) {
      document.removeEventListener('visibilitychange', this.handleVisibilityChange!);
    }

    this.activityListeners = [];
    this.isInitialized = false;
  }

  private notifyActivityListeners() {
    this.activityListeners.forEach(listener => {
      try {
        listener();
      } catch (error) {
        // Silent error handling for activity listeners
      }
    });
  }

  /**
   * Check if user is currently active
   */
  isUserActive(): boolean {
    if (!this.isEnabled) return false;
    const timeSinceActivity = Date.now() - this.lastActivity;
    return timeSinceActivity < this.INACTIVITY_THRESHOLD;
  }

  /**
   * Get time since last activity in milliseconds
   */
  getTimeSinceLastActivity(): number {
    if (!this.isEnabled) return Infinity;
    return Date.now() - this.lastActivity;
  }

  /**
   * Add listener for activity events
   */
  onActivity(callback: () => void): () => void {
    if (!this.isEnabled) return () => {}; // Return no-op unsubscriber
    
    this.activityListeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.activityListeners.indexOf(callback);
      if (index > -1) {
        this.activityListeners.splice(index, 1);
      }
    };
  }

  /**
   * Check if token refresh should be performed based on user activity
   */
  shouldRefreshToken(): boolean {
    if (!this.isEnabled || !this.isUserActive()) {
      return false;
    }
    return true;
  }

  /**
   * Force update activity timestamp (useful for programmatic activity)
   */
  markActive() {
    if (!this.isEnabled) return;
    this.lastActivity = Date.now();
    this.notifyActivityListeners();
  }
}

// Singleton instance
export const userActivityTracker = new UserActivityTracker();

/**
 * Hook to use activity tracker in React components
 */
export function useUserActivity() {
  // Note: Import React in the component that uses this hook
  // const [isActive, setIsActive] = React.useState(userActivityTracker.isUserActive());
  
  // For now, return the tracker methods directly
  return {
    isActive: userActivityTracker.isUserActive(),
    timeSinceLastActivity: userActivityTracker.getTimeSinceLastActivity(),
    shouldRefreshToken: userActivityTracker.shouldRefreshToken(),
    onActivity: userActivityTracker.onActivity.bind(userActivityTracker),
  };
}
