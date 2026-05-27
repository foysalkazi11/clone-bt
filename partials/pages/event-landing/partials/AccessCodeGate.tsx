"use client";

import { useState } from "react";
import styles from "./AccessCodeGate.module.scss";

interface AccessCodeGateProps {
  onVerify: (code: string) => boolean;
  eventName: string;
  tabLabel: string; // e.g. "attendees", "donors"
}

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 30_000; // 30 seconds

const AccessCodeGate = ({ onVerify, eventName, tabLabel }: AccessCodeGateProps): React.ReactElement => {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);

  const isLocked = lockedUntil !== null && Date.now() < lockedUntil;

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    if (isLocked) return;

    const isValid = onVerify(code);
    if (!isValid) {
      const next = attempts + 1;
      setAttempts(next);
      setError(true);
      setTimeout(() => setError(false), 3000);

      if (next >= MAX_ATTEMPTS) {
        setLockedUntil(Date.now() + LOCKOUT_MS);
        setAttempts(0);
        setTimeout(() => setLockedUntil(null), LOCKOUT_MS);
      }
    }
  };

  return (
    <div className={styles.gate}>
      <div className={styles.gate__card}>
        <svg
          className={styles.gate__icon}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
          />
        </svg>

        <h3 className={styles.gate__title}>Access Code Required</h3>
        <p className={styles.gate__description}>
          Enter the event code to view {tabLabel} for {eventName}.
        </p>

        <form onSubmit={handleSubmit} className={styles.gate__form}>
          <input
            type="text"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            placeholder="Enter event code"
            className={`${styles.gate__input} ${error ? styles["gate__input--error"] : ""}`}
            aria-label="Event access code"
            autoComplete="off"
          />
          <button
            type="submit"
            className={styles.gate__submitBtn}
            disabled={!code.trim() || isLocked}
          >
            {isLocked ? "Too many attempts" : "Verify"}
          </button>
        </form>

        {isLocked && (
          <p className={styles.gate__error}>
            Too many attempts. Please wait 30 seconds and try again.
          </p>
        )}
        {error && !isLocked && (
          <p className={styles.gate__error}>
            Invalid code. Please check and try again.{" "}
            {attempts > 2 && `(${MAX_ATTEMPTS - attempts} attempts remaining)`}
          </p>
        )}

        <p className={styles.gate__hint}>
          The code was shared by the event organizer.
        </p>
      </div>
    </div>
  );
};

export default AccessCodeGate;
