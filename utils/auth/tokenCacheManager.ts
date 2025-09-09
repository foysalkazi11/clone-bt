/**
 * Token Cache Manager
 * 
 * Smart adaptive token caching system that optimizes cache duration
 * based on token expiration time for optimal performance and security.
 */

interface TokenCacheState {
  cachedToken: string;
  lastTokenFetch: number;
}

export class TokenCacheManager {
  private state: TokenCacheState;

  constructor(initialToken: string = '') {
    this.state = {
      cachedToken: initialToken,
      lastTokenFetch: 0,
    };
  }

  /**
   * Extract token expiration time from JWT token
   */
  private getTokenExpiration(token: string): number {
    try {
      if (!token) return 0;
      
      // Decode JWT payload (second part of JWT)
      const tokenParts = token.split('.');
      if (tokenParts.length !== 3) return 0;
      
      const payload = JSON.parse(atob(tokenParts[1]));
      return payload.exp || 0;
    } catch (error) {
      return 0;
    }
  }

  /**
   * Calculate smart adaptive cache duration based on token lifetime
   */
  private calculateCacheDuration(timeUntilExpiry: number): number {
    let cacheDuration: number;
    
    if (timeUntilExpiry < 600) {
      // Short tokens (< 10 minutes): Use 50% to prevent excessive API calls
      cacheDuration = Math.floor(timeUntilExpiry * 0.5 * 1000);
    } else if (timeUntilExpiry > 7200) {
      // Long tokens (> 2 hours): Cap at 10 minutes to prevent stale tokens
      const optimalDuration = Math.floor(timeUntilExpiry * 0.2 * 1000);
      cacheDuration = Math.min(600000, optimalDuration); // Max 10 minutes
    } else {
      // Normal tokens (10 min - 2 hours): Pure 20% of remaining lifetime
      cacheDuration = Math.floor(timeUntilExpiry * 0.2 * 1000);
    }

    return cacheDuration;
  }

  /**
   * Determine if token should be refreshed based on smart caching strategy
   */
  shouldRefreshToken(): boolean {
    const tokenExp = this.getTokenExpiration(this.state.cachedToken);
    
    if (!tokenExp) {
      // No expiration info, use default 5-minute cache
      return Date.now() - this.state.lastTokenFetch > 300000;
    }

    const currentTime = Math.floor(Date.now() / 1000);
    const timeUntilExpiry = tokenExp - currentTime;
    
    // Critical: Token expires in < 5 minutes, force immediate refresh
    if (timeUntilExpiry < 300) {
      return true;
    }
    
    // Calculate cache duration using smart adaptive strategy
    const cacheDuration = this.calculateCacheDuration(timeUntilExpiry);
    const timeSinceLastFetch = Date.now() - this.state.lastTokenFetch;
    
    return timeSinceLastFetch > cacheDuration;
  }

  /**
   * Update cached token and timestamp
   */
  updateToken(newToken: string): void {
    this.state.cachedToken = newToken;
    this.state.lastTokenFetch = Date.now();
  }

  /**
   * Get current cached token
   */
  getCachedToken(): string {
    return this.state.cachedToken;
  }

  /**
   * Get time since last token fetch
   */
  getTimeSinceLastFetch(): number {
    return Date.now() - this.state.lastTokenFetch;
  }

  /**
   * Get token expiration info for debugging
   */
  getTokenInfo(): {
    expiresAt: number;
    timeUntilExpiry: number;
    isExpired: boolean;
    isExpiringSoon: boolean;
  } {
    const tokenExp = this.getTokenExpiration(this.state.cachedToken);
    const currentTime = Math.floor(Date.now() / 1000);
    const timeUntilExpiry = tokenExp - currentTime;
    
    return {
      expiresAt: tokenExp,
      timeUntilExpiry: Math.max(0, timeUntilExpiry),
      isExpired: timeUntilExpiry <= 0,
      isExpiringSoon: timeUntilExpiry < 300, // Less than 5 minutes
    };
  }

  /**
   * Reset cache state (useful for logout)
   */
  reset(): void {
    this.state = {
      cachedToken: '',
      lastTokenFetch: 0,
    };
  }
}
