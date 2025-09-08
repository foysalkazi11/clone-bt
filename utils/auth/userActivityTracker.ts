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

  constructor() {
    if (typeof window !== 'undefined') {
      this.initializeActivityListeners();
    }
  }

  private initializeActivityListeners() {
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    const updateActivity = () => {
      this.lastActivity = Date.now();
      this.notifyActivityListeners();
    };

    events.forEach(event => {
      document.addEventListener(event, updateActivity, { passive: true });
    });

    // Also listen for visibility changes
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        this.lastActivity = Date.now();
        this.notifyActivityListeners();
      }
    });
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
    const timeSinceActivity = Date.now() - this.lastActivity;
    return timeSinceActivity < this.INACTIVITY_THRESHOLD;
  }

  /**
   * Get time since last activity in milliseconds
   */
  getTimeSinceLastActivity(): number {
    return Date.now() - this.lastActivity;
  }

  /**
   * Add listener for activity events
   */
  onActivity(callback: () => void): () => void {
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
    if (!this.isUserActive()) {
      return false;
    }
    return true;
  }

  /**
   * Force update activity timestamp (useful for programmatic activity)
   */
  markActive() {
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
