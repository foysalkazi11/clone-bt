/**
 * Authentication Error Detection Utilities
 * 
 * This module provides utilities to detect various types of authentication
 * and authorization errors that should trigger automatic logout.
 */

export interface GraphQLError {
  message: string;
  locations?: Array<{ line: number; column: number; sourceName?: string }>;
  path?: Array<string | number>;
  extensions?: {
    errorType?: string;
    code?: string;
    [key: string]: any;
  };
}

export interface NetworkError {
  statusCode?: number;
  message?: string;
  [key: string]: any;
}

/**
 * Check if a GraphQL error indicates authentication/authorization failure
 */
export function isAuthenticationError(error: GraphQLError): boolean {
  const { message, extensions } = error;
  const errorType = extensions?.errorType || extensions?.code;

  // Common authentication error messages
  const authMessages = [
    'Unauthorized',
    'Token expired',
    'Invalid token',
    'Invalid user request',
    'Authentication failed',
    'Access denied',
    'Forbidden',
    'Not authenticated',
    'Session expired',
    'Invalid session',
    'Token invalid',
    'Authentication required',
    'User not found',
    'Invalid credentials',
    'Token malformed',
    'Token signature invalid',
    'Token not found',
    'Authorization failed',
    'Permission denied',
    'User not authorized',
    'Invalid user',
    'User session expired',
    'Authentication token expired',
    'Invalid authentication token',
    'User authentication failed',
    'Token verification failed',
    'Invalid user session',
    'User access denied',
    'Authentication token invalid',
    'User not authenticated',
    'Session invalid',
    'Token not valid',
    'Authentication error',
    'Authorization error',
    'Access token expired',
    'Refresh token expired',
    'Invalid access token',
    'Invalid refresh token'
  ];

  // Check message content
  const messageMatch = authMessages.some(authMsg => 
    message?.toLowerCase().includes(authMsg.toLowerCase())
  );

  // Check specific error types that indicate auth issues
  const errorTypeMatch = [
    'Lambda:Unhandled',
    'UNAUTHENTICATED',
    'UNAUTHORIZED',
    'FORBIDDEN',
    'AUTHENTICATION_ERROR',
    'AUTHORIZATION_ERROR',
    'TOKEN_EXPIRED',
    'INVALID_TOKEN',
    'SESSION_EXPIRED'
  ].includes(errorType || '');

  // Check for specific Lambda error patterns
  const lambdaAuthError = errorType === 'Lambda:Unhandled' && 
    (message?.includes('Invalid user request') || 
     message?.includes('Authentication') ||
     message?.includes('Token') ||
     message?.includes('User'));

  return messageMatch || errorTypeMatch || lambdaAuthError;
}

/**
 * Check if a network error indicates authentication failure
 */
export function isNetworkAuthenticationError(error: NetworkError): boolean {
  const { statusCode, message } = error;

  // HTTP status codes that indicate auth issues
  const authStatusCodes = [401, 403, 419]; // 419 is session expired

  // Check status code
  if (statusCode && authStatusCodes.includes(statusCode)) {
    return true;
  }

  // Check message content for auth-related errors
  if (message) {
    const authMessages = [
      'unauthorized',
      'forbidden',
      'authentication failed',
      'token expired',
      'invalid token',
      'access denied',
      'session expired',
      'not authenticated'
    ];

    return authMessages.some(authMsg => 
      message.toLowerCase().includes(authMsg.toLowerCase())
    );
  }

  return false;
}

/**
 * Get a user-friendly error message for authentication errors
 */
export function getAuthenticationErrorMessage(error: GraphQLError | NetworkError): string {
  if ('message' in error) {
    const { message } = error;
    
    // Map common error messages to user-friendly versions
    const errorMappings: Record<string, string> = {
      'Invalid user request': 'Your session has expired. Please log in again.',
      'Token expired': 'Your session has expired. Please log in again.',
      'Invalid token': 'Your session is invalid. Please log in again.',
      'Unauthorized': 'You are not authorized to perform this action.',
      'Authentication failed': 'Authentication failed. Please log in again.',
      'Access denied': 'Access denied. Please check your permissions.',
      'Forbidden': 'Access forbidden. Please contact your administrator.',
      'Session expired': 'Your session has expired. Please log in again.',
      'Not authenticated': 'You are not logged in. Please log in to continue.',
      'User not found': 'User account not found. Please contact support.',
      'Invalid credentials': 'Invalid login credentials. Please try again.',
      'Permission denied': 'You do not have permission to perform this action.',
      'User not authorized': 'You are not authorized to access this resource.',
      'Authentication token expired': 'Your session has expired. Please log in again.',
      'Invalid authentication token': 'Your session is invalid. Please log in again.',
      'User authentication failed': 'Authentication failed. Please log in again.',
      'Token verification failed': 'Session verification failed. Please log in again.',
      'Invalid user session': 'Your session is invalid. Please log in again.',
      'User access denied': 'Access denied. Please contact your administrator.',
      'Authentication token invalid': 'Your session is invalid. Please log in again.',
      'User not authenticated': 'You are not logged in. Please log in to continue.',
      'Session invalid': 'Your session is invalid. Please log in again.',
      'Token not valid': 'Your session is invalid. Please log in again.',
      'Authentication error': 'An authentication error occurred. Please log in again.',
      'Authorization error': 'An authorization error occurred. Please contact support.',
      'Access token expired': 'Your session has expired. Please log in again.',
      'Refresh token expired': 'Your session has expired. Please log in again.',
      'Invalid access token': 'Your session is invalid. Please log in again.',
      'Invalid refresh token': 'Your session is invalid. Please log in again.'
    };

    // Find matching error message
    for (const [key, value] of Object.entries(errorMappings)) {
      if (message?.includes(key)) {
        return value;
      }
    }

    // Default message for unknown auth errors
    return 'An authentication error occurred. Please log in again.';
  }

  return 'An authentication error occurred. Please log in again.';
}

/**
 * Log authentication error details for debugging
 */
export function logAuthenticationError(error: GraphQLError | NetworkError, context?: string): void {
  const timestamp = new Date().toISOString();
  const errorType = 'extensions' in error ? 
    (error.extensions?.errorType || error.extensions?.code) : 
    'NetworkError';
  
  console.group(`🔒 Authentication Error Detected ${context ? `(${context})` : ''}`);
  console.log(`Timestamp: ${timestamp}`);
  console.log(`Error Type: ${errorType}`);
  console.log(`Message: ${error.message || 'No message'}`);
  
  if ('path' in error && error.path) {
    console.log(`GraphQL Path: ${error.path.join('.')}`);
  }
  
  if ('statusCode' in error && error.statusCode) {
    console.log(`HTTP Status: ${error.statusCode}`);
  }
  
  if ('extensions' in error && error.extensions) {
    console.log(`Extensions:`, error.extensions);
  }
  
  console.log(`User Message: ${getAuthenticationErrorMessage(error)}`);
  console.groupEnd();
}
