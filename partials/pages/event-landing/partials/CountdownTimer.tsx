"use client";

import { useState, useEffect } from "react";
import styles from "./CountdownTimer.module.scss";

interface CountdownTimerProps {
  targetDate: string;
  /** Label shown when countdown reaches zero */
  expiredLabel?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const difference = new Date(targetDate).getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    expired: false,
  };
}

const CountdownTimer = ({ targetDate, expiredLabel = "Event has started!" }: CountdownTimerProps): React.ReactElement => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(targetDate));

  useEffect(() => {
    // Tick every second when < 1 day, every minute otherwise
    const getInterval = (): number => {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) return 0;
      return diff < 86_400_000 ? 1000 : 60_000;
    };

    let interval = getInterval();
    if (interval === 0) return;

    const timer = setInterval(() => {
      const next = calculateTimeLeft(targetDate);
      setTimeLeft(next);

      // Switch to second-precision once under 1 day
      const newInterval = getInterval();
      if (newInterval !== interval && newInterval > 0) {
        clearInterval(timer);
        interval = newInterval;
      }

      if (next.expired) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.expired) {
    return (
      <div className={styles.countdown}>
        <div className={styles.countdown__box}>
          <div className={styles.countdown__value} style={{ fontSize: "1rem" }}>
            {expiredLabel}
          </div>
        </div>
      </div>
    );
  }

  // Show seconds only when under 1 day
  const showSeconds = timeLeft.days === 0;

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hrs" },
    { value: timeLeft.minutes, label: "Min" },
    ...(showSeconds ? [{ value: timeLeft.seconds, label: "Sec" }] : []),
  ];

  return (
    <div className={styles.countdown}>
      {units.map((unit) => (
        <div key={unit.label} className={styles.countdown__box}>
          <div className={styles.countdown__value}>{unit.value}</div>
          <div className={styles.countdown__label}>{unit.label}</div>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
