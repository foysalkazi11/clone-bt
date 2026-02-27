/**
 * Unified Session Access Utilities
 * 
 * This module provides a unified interface for accessing sessions
 * in both SSR and CSR contexts with proper security considerations.
 */

import { fetchAuthSession } from "aws-amplify/auth";
import { getSession } from "library/amplify";
import getUser from "utils/server/getUser";

export interface SessionInfo {
  isAuthenticated: boolean;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
    tenant: string;
  };
  tokens?: {
    idToken?: string;
    accessToken?: string;
  };
}

/**
 * Get session information in server-side context
 * Uses secure server-side cookie access
 */
export async function getServerSession(): Promise<SessionInfo> {
  try {
    const session = await getSession();
    const user = await getUser();
    
    const isAuthenticated = !!(
      session?.tokens?.idToken && 
      session?.tokens?.accessToken &&
      user?.id
    );

    return {
      isAuthenticated,
      token: user.token,
      user: isAuthenticated ? {
        id: user.id,
        email: user.email,
        name: user.name,
        tenant: user.tenant,
      } : undefined,
      tokens: isAuthenticated && session.tokens?.idToken && session.tokens?.accessToken ? {
        idToken: session.tokens.idToken.toString(),
        accessToken: session.tokens.accessToken.toString(),
      } : undefined,
    };
  } catch (error) {
    console.error("Error getting server session:", error);
    return {
      isAuthenticated: false,
    };
  }
}

/**
 * Get session information in client-side context
 * Uses client-side Amplify session management
 */
export async function getClientSession(): Promise<SessionInfo> {
  try {
    const session = await fetchAuthSession();
    
    const isAuthenticated = !!(
      session?.tokens?.idToken && 
      session?.tokens?.accessToken
    );

    if (!isAuthenticated) {
      return { isAuthenticated: false };
    }

    const payload = session.tokens?.idToken?.payload;
    
    if (!payload) {
      return { isAuthenticated: false };
    }
    
    return {
      isAuthenticated: true,
      token: session.tokens?.idToken?.toString() || '',
      user: {
        id: payload.sub as string,
        email: payload.email as string,
        name: payload.name as string || payload.email as string,
        tenant: payload['custom:tenantId'] as string || '',
      },
      tokens: {
        idToken: session.tokens?.idToken?.toString() || '',
        accessToken: session.tokens?.accessToken?.toString() || '',
      },
    };
  } catch (error) {
    console.error("Error getting client session:", error);
    return {
      isAuthenticated: false,
    };
  }
}

/**
 * Universal session getter that works in both SSR and CSR
 * Automatically detects the context and uses appropriate method
 */
export async function getUniversalSession(): Promise<SessionInfo> {
  // Check if we're in server-side context
  if (typeof window === 'undefined') {
    return getServerSession();
  } else {
    return getClientSession();
  }
}

/**
 * Check if user is authenticated (universal)
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getUniversalSession();
  return session.isAuthenticated;
}

/**
 * Get current user token (universal)
 */
export async function getCurrentToken(): Promise<string | null> {
  const session = await getUniversalSession();
  return session.token || null;
}

/**
 * Get current user info (universal)
 */
export async function getCurrentUser(): Promise<SessionInfo['user'] | null> {
  const session = await getUniversalSession();
  return session.user || null;
}
