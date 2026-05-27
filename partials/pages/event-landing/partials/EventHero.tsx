"use client";

import type { EventData } from "data/events/types";
import CountdownTimer from "./CountdownTimer";
import styles from "./EventHero.module.scss";

interface EventHeroProps {
  event: EventData;
  onRegisterClick: () => void;
  onEnterEvent?: () => void;
}

const EventHero = ({ event, onRegisterClick, onEnterEvent }: EventHeroProps): React.ReactElement => {
  return (
    <>
      {/* Hero Banner */}
      <div
        className={styles.hero}
        style={{
          "--hero-bg": event.heroImage
            ? `${event.theme.heroGradient}, url(${event.heroImage})`
            : event.theme.heroGradient,
          "--hero-bg-mobile": (event.ogImage || event.heroImage)
            ? `${event.theme.heroGradient}, url(${event.ogImage || event.heroImage})`
            : event.theme.heroGradient,
        } as React.CSSProperties}
      >
        <div className={styles.hero__pattern} />
        <div className={styles.hero__content}>
          {/* Badge */}
          {event.badge && (
            <div className={styles.hero__badge}>{event.badge}</div>
          )}

          {/* Title & Tagline */}
          <h1 className={styles.hero__title}>{event.name}</h1>
          <p className={styles.hero__tagline}>{event.tagline}</p>

          {/* Date & Location */}
          <div className={styles.hero__meta}>
            <div className={styles.hero__metaItem}>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>
                {new Date(event.dates.start).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                })}
                {" - "}
                {new Date(event.dates.end).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className={styles.hero__metaItem}>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
              </svg>
              <span>
                {event.shortLocation || event.locations[0]?.name}
              </span>
            </div>
          </div>

          {/* Countdown */}
          <CountdownTimer targetDate={event.dates.start} />

          {/* CTA */}
          <div className={styles.hero__ctaGroup}>
            <button
              className={styles.hero__cta}
              onClick={onRegisterClick}
              type="button"
            >
              Register Now
            </button>
            {onEnterEvent && (
              <button
                className={styles.hero__ctaSecondary}
                onClick={onEnterEvent}
                type="button"
              >
                Enter Event
                <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className={styles.statsBar}>
        <div className={styles.statsBar__inner}>
          {event.stats.map((stat) => (
            <div key={stat.label} className={styles.statsBar__item}>
              <div className={styles.statsBar__value}>{stat.value}</div>
              <div className={styles.statsBar__label}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default EventHero;
