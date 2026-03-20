import { useState, useEffect, useCallback } from "react";
import type { EventData } from "data/events/types";
import { loadEventConfig, applyConfigToEvent, findEventConfig, type EventLandingConfig } from "utils/eventConfig";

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

  const localConfig =
    loadEventConfig(baseEvent.id) ||
    (baseEvent.spaceSlug ? loadEventConfig(baseEvent.spaceSlug) : null) ||
    findEventConfig();

  if (!localConfig) return null;

  // If the server applied a database config, only use localStorage if it's newer
  if (baseEvent.configUpdatedAt) {
    const dbTime = new Date(baseEvent.configUpdatedAt).getTime();
    const localTime = localConfig.updatedAt
      ? new Date(localConfig.updatedAt).getTime()
      : 0;

    if (localTime <= dbTime) {
      // localStorage is older or same — database wins
      return null;
    }
  }

  return localConfig;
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
  // Apply config eagerly on first render (client-side only)
  const [event, setEvent] = useState<EventData>(() => {
    const config = resolveConfig(baseEvent);
    return config ? applyConfigToEvent(baseEvent, config) : baseEvent;
  });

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
