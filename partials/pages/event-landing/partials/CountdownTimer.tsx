"use client";

import { useState, useEffect } from "react";
import styles from "./CountdownTimer.module.scss";

interface CountdownTimerProps {
  targetDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
}

function calculateTimeLeft(targetDate: string): TimeLeft {
  const difference = new Date(targetDate).getTime() - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
  };
}

const CountdownTimer = ({ targetDate }: CountdownTimerProps): React.ReactElement => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 60000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hrs" },
    { value: timeLeft.minutes, label: "Min" },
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
