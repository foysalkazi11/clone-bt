"use client";

import type { EventData } from "data/events/types";
import CountdownTimer from "./CountdownTimer";
import styles from "./EventHero.module.scss";

interface EventHeroProps {
  event: EventData;
  onRegisterClick: () => void;
}

const EventHero = ({ event, onRegisterClick }: EventHeroProps): React.ReactElement => {
  return (
    <>
      {/* Hero Banner */}
      <div
        className={styles.hero}
        style={{
          backgroundImage: event.heroImage
            ? `${event.theme.heroGradient}, url(${event.heroImage})`
            : event.theme.heroGradient,
        }}
      >
        <div className={styles.hero__pattern} />
        <div className={styles.hero__content}>
          {/* Event Icon */}
          <div className={styles.hero__icon}>
            <svg
              className="w-10 h-10 text-yellow-300"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </div>

          {/* Badge */}
          {event.badge && (
            <span className={styles.hero__badge}>{event.badge}</span>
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
                {event.locations.map((l) => l.name.split(",")[0]).join(" & ")}
              </span>
            </div>
          </div>

          {/* Countdown */}
          <CountdownTimer targetDate={event.dates.start} />

          {/* CTA */}
          <div>
            <button
              className={styles.hero__cta}
              onClick={onRegisterClick}
              type="button"
            >
              Register Now
            </button>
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
