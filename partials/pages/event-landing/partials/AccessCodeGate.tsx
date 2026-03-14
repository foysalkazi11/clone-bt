"use client";

import { useState } from "react";
import styles from "./AccessCodeGate.module.scss";

interface AccessCodeGateProps {
  onVerify: (code: string) => boolean;
  eventName: string;
  tabLabel: string; // e.g. "attendees", "donors"
}

const AccessCodeGate = ({ onVerify, eventName, tabLabel }: AccessCodeGateProps): React.ReactElement => {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const isValid = onVerify(code);
    if (!isValid) {
      setError(true);
      setTimeout(() => setError(false), 3000);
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
            disabled={!code.trim()}
          >
            Verify
          </button>
        </form>

        {error && (
          <p className={styles.gate__error}>
            Invalid code. Please check and try again.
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
