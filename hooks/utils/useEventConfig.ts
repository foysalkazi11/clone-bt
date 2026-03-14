import { useState, useEffect } from "react";
import type { EventData } from "data/events/types";
import { loadEventConfig, applyConfigToEvent } from "utils/eventConfig";

/**
 * Hook that merges localStorage config overrides onto base EventData.
 * Returns the merged event on first render (after hydration).
 * Listens for storage events so changes from settings pages
 * are picked up if the landing page is open in another tab.
 */
export function useEventConfig(baseEvent: EventData): EventData {
  const [event, setEvent] = useState<EventData>(baseEvent);

  useEffect(() => {
    // Settings save by space.slug, so check both event.id and event.spaceSlug
    const config =
      loadEventConfig(baseEvent.id) ||
      (baseEvent.spaceSlug ? loadEventConfig(baseEvent.spaceSlug) : null);
    if (config) {
      setEvent(applyConfigToEvent(baseEvent, config));
    }

    const handleStorage = (e: StorageEvent): void => {
      if (e.key?.startsWith("bigtopa_event_config_")) {
        const updated =
          loadEventConfig(baseEvent.id) ||
          (baseEvent.spaceSlug ? loadEventConfig(baseEvent.spaceSlug) : null);
        setEvent(applyConfigToEvent(baseEvent, updated));
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [baseEvent]);

  return event;
}
