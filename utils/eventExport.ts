/**
 * Event Export/Import
 *
 * Downloads event configuration as a .bigtopa.json file (export)
 * and parses uploaded files back into EventLandingConfig (import).
 *
 * Excludes attendees and donors — those come from Stripe in production.
 */

import type { EventLandingConfig } from "./eventConfig";
import type { ShopItem } from "data/events/types";

// --- Export Envelope ---

export interface EventExportEnvelope {
  _bigtopa: "event-template";
  version: 1;
  exportedAt: string;
  sourceName?: string;
  config: EventLandingConfig;
  shopItems?: ShopItem[];
  relationshipOptions?: string[];
  tshirtSizes?: string[];
}

/**
 * Build an export envelope and trigger a browser download.
 */
export function exportEventConfig(
  config: EventLandingConfig,
  extras?: {
    shopItems?: ShopItem[];
    relationshipOptions?: string[];
    tshirtSizes?: string[];
  },
): void {
  const envelope: EventExportEnvelope = {
    _bigtopa: "event-template",
    version: 1,
    exportedAt: new Date().toISOString(),
    sourceName: config.market?.eventName,
    config,
    shopItems: extras?.shopItems,
    relationshipOptions: extras?.relationshipOptions,
    tshirtSizes: extras?.tshirtSizes,
  };

  const json = JSON.stringify(envelope, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const slug = (config.market?.eventName || "event")
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
  const filename = `${slug}.bigtopa.json`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Parse and validate an uploaded .bigtopa.json file.
 * Returns the typed envelope or throws on invalid input.
 */
export function parseEventImport(jsonString: string): EventExportEnvelope {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonString);
  } catch {
    throw new Error("Invalid JSON file");
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    (parsed as Record<string, unknown>)._bigtopa !== "event-template"
  ) {
    throw new Error("Not a valid BigTopa event export file");
  }

  const envelope = parsed as Record<string, unknown>;

  if (typeof envelope.version !== "number" || envelope.version > 1) {
    throw new Error(`Unsupported export version: ${envelope.version}`);
  }

  if (!envelope.config || typeof envelope.config !== "object") {
    throw new Error("Export file is missing event configuration");
  }

  return parsed as EventExportEnvelope;
}

/**
 * Read a File object and parse it as an event import.
 * Returns a promise that resolves to the envelope.
 */
export function readEventImportFile(file: File): Promise<EventExportEnvelope> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const envelope = parseEventImport(reader.result as string);
        resolve(envelope);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
}
