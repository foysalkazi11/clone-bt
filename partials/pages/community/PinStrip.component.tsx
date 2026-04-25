"use client";

import React, { useState, useCallback } from "react";
import styles from "./PinStrip.module.scss";

export type PinType = "meetup" | "rsvp" | "campaign" | "gallery";

export interface PinItem {
  id: string;
  type: PinType;
  title: string;
  subtitle?: string;
  ctaLabel: string;
  onCta: () => void;
}

interface PinStripProps {
  items: PinItem[];
  spaceId: string;
}

const MAX_VISIBLE = 4;

function useDismissedPins(spaceId: string): {
  dismissed: Set<string>;
  dismiss: (id: string) => void;
} {
  const key = `bigtopa:pins:dismissed:${spaceId}`;

  const [dismissed, setDismissed] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const stored = localStorage.getItem(key);
      return stored ? new Set(JSON.parse(stored) as string[]) : new Set();
    } catch {
      return new Set();
    }
  });

  const dismiss = useCallback(
    (id: string) => {
      setDismissed((prev) => {
        const next = new Set(prev);
        next.add(id);
        try {
          localStorage.setItem(key, JSON.stringify([...next]));
        } catch {}
        return next;
      });
    },
    [key],
  );

  return { dismissed, dismiss };
}

const PIN_ICONS: Record<PinType, React.ReactElement> = {
  meetup: (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  rsvp: (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  ),
  campaign: (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  gallery: (
    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
};

const PinStrip = ({ items, spaceId }: PinStripProps): React.ReactElement | null => {
  const { dismissed, dismiss } = useDismissedPins(spaceId);
  const [expanded, setExpanded] = useState(false);

  const visible = items.filter((item) => !dismissed.has(item.id));
  if (visible.length === 0) return null;

  const shown = expanded ? visible : visible.slice(0, MAX_VISIBLE);
  const overflowCount = visible.length - MAX_VISIBLE;

  return (
    <div className={styles.pinStrip} role="list" aria-label="Pinned items">
      {shown.map((item) => (
        <div
          key={item.id}
          className={`${styles.card} ${styles[`card--${item.type}`]}`}
          role="listitem"
        >
          <div className={styles.card__content}>
            <span className={styles.card__title}>{item.title}</span>
            {item.subtitle && (
              <span className={styles.card__subtitle}>{item.subtitle}</span>
            )}
          </div>
          <div className={styles.card__actions}>
            <button
              type="button"
              className={styles.card__cta}
              onClick={item.onCta}
              aria-label={`${item.ctaLabel} — ${item.title}`}
            >
              <span className={styles.card__ctaIcon}>{PIN_ICONS[item.type]}</span>
              <span className={styles.card__ctaLabel}>{item.ctaLabel}</span>
            </button>
          </div>
          <button
            type="button"
            className={styles.card__dismiss}
            onClick={() => dismiss(item.id)}
            aria-label={`Dismiss ${item.title}`}
          >
            <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
      {!expanded && overflowCount > 0 && (
        <button
          type="button"
          className={styles.overflow}
          onClick={() => setExpanded(true)}
          aria-label={`Show ${overflowCount} more pinned items`}
        >
          +{overflowCount} more
        </button>
      )}
    </div>
  );
};

export default PinStrip;
