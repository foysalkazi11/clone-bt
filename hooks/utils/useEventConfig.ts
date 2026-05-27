import { useState, useEffect, useCallback } from "react";
import type { EventData } from "data/events/types";
import { loadEventConfig, applyConfigToEvent, type EventLandingConfig } from "utils/eventConfig";

/**
 * Resolve localStorage config, but only if it's newer than the database config.
 *
 * Priority:
 * - If the server already applied configJson from the database (configUpdatedAt is set),
 *   only use localStorage if its updatedAt is MORE RECENT. This prevents stale
 *   localStorage in other browsers from overriding the authoritative DB data.
 * - If no database config exists, use localStorage as before (backwards-compatible).
 */
function resolveConfig(baseEvent: EventData): EventLandingConfig | null {
  if (typeof window === "undefined") return null;

  const byId = loadEventConfig(baseEvent.id) as EventLandingConfig | null;
  if (byId) return byId;

  if (baseEvent.spaceSlug) {
    return loadEventConfig(baseEvent.spaceSlug);
  }

  return null;
}

/**
 * Hook that merges localStorage config overrides onto base EventData.
 *
 * Only applies localStorage when it's newer than the database config.
 * This ensures all browsers show consistent data from the DB, while
 * still allowing live preview in the browser where an admin is editing.
 *
 * Polls every 2s for same-tab changes from settings pages.
 */
export function useEventConfig(baseEvent: EventData): EventData {
  // Always initialize with server value — prevents hydration mismatch.
  // localStorage is client-only; reading it in the useState initializer
  // produces different initial state on server vs client → crash.
  const [event, setEvent] = useState<EventData>(baseEvent);

  const refresh = useCallback(() => {
    const config = resolveConfig(baseEvent);
    if (config) {
      setEvent(applyConfigToEvent(baseEvent, config));
    } else {
      // No localStorage override (or it's stale) — use base from server
      setEvent(baseEvent);
    }
  }, [baseEvent]);

  useEffect(() => {
    // Re-apply after hydration in case SSR didn't have localStorage
    refresh();

    // Cross-tab storage events
    const handleStorage = (e: StorageEvent): void => {
      if (e.key?.startsWith("bigtopa_event_config_")) refresh();
    };
    window.addEventListener("storage", handleStorage);

    // Poll for same-tab changes
    const interval = setInterval(refresh, 2000);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, [refresh]);

  return event;
}
