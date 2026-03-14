"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_PREFIX = "bt_event_code_";

function getStorageKey(eventId: string): string {
  return `${STORAGE_PREFIX}${eventId}`;
}

interface EventAccessState {
  hasAccess: boolean;
  verifyCode: (code: string) => boolean;
  clearAccess: () => void;
}

/**
 * Hook to manage access code verification for gated event tabs.
 * Stores verified code in localStorage so users don't need to re-enter.
 */
export function useEventAccess(eventId: string, correctCode?: string): EventAccessState {
  const [hasAccess, setHasAccess] = useState(false);

  useEffect(() => {
    if (!correctCode) {
      // No code required = open access
      setHasAccess(true);
      return;
    }

    try {
      const stored = localStorage.getItem(getStorageKey(eventId));
      if (stored === correctCode) {
        setHasAccess(true);
      }
    } catch {
      // localStorage unavailable (SSR, private browsing) — stay locked
    }
  }, [eventId, correctCode]);

  const verifyCode = useCallback(
    (code: string): boolean => {
      if (!correctCode) return true;

      const isValid = code.trim().toUpperCase() === correctCode.toUpperCase();
      if (isValid) {
        setHasAccess(true);
        try {
          localStorage.setItem(getStorageKey(eventId), correctCode);
        } catch {
          // localStorage unavailable — still grant session access
        }
      }
      return isValid;
    },
    [eventId, correctCode]
  );

  const clearAccess = useCallback((): void => {
    setHasAccess(false);
    try {
      localStorage.removeItem(getStorageKey(eventId));
    } catch {
      // ignore
    }
  }, [eventId]);

  return { hasAccess, verifyCode, clearAccess };
}
