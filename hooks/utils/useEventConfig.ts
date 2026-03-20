import { useState, useEffect, useCallback } from "react";
import type { EventData } from "data/events/types";
import { loadEventConfig, applyConfigToEvent, type EventLandingConfig } from "utils/eventConfig";

function resolveConfig(baseEvent: EventData) {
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
 * Applies config immediately on first client render to avoid flash.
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
