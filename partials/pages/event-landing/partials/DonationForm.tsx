"use client";

import { useState } from "react";
import EventCheckout from "@atomic/organism/EventCheckout/EventCheckout.component";
import styles from "./DonationForm.module.scss";

interface DonationFormProps {
  eventId: string;
  eventName: string;
  tenantId?: string;
  onBack: () => void;
  onPaymentSuccess?: () => void;
}

const PRESET_AMOUNTS = [25, 50, 100, 250, 500];

const DonationForm = ({ eventId, eventName, tenantId, onBack, onPaymentSuccess }: DonationFormProps): React.ReactElement => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const activeAmount = isCustom ? Number(customAmount) || 0 : selectedAmount || 0;

  const handlePresetClick = (amount: number): void => {
    setSelectedAmount(amount);
    setIsCustom(false);
    setCustomAmount("");
  };

  const handleCustomFocus = (): void => {
    setIsCustom(true);
    setSelectedAmount(null);
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    if (activeAmount <= 0) return;
    setShowCheckout(true);
  };

  if (submitted) {
    return (
      <div className={styles.donation}>
        <div className={styles.donation__success}>
          <div className={styles.donation__successIcon}>
            <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className={styles.donation__successTitle}>Thank You for Your Generosity!</h3>
          <p className={styles.donation__successText}>
            Your ${activeAmount.toLocaleString()} donation to {eventName} has been received.
            A confirmation has been sent to {email}.
          </p>
          <button type="button" className={styles.donation__backBtn} onClick={onBack}>
            Back to Donors
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.donation}>
      <button type="button" className={styles.donation__backBtn} onClick={onBack}>
        ← Back to Donors
      </button>

      <h2 className={styles.donation__title}>Make a Donation</h2>
      <p className={styles.donation__subtitle}>
        Support {eventName} with a contribution
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {/* Amount Selection */}
        <section className={styles.donation__section}>
          <h3 className={styles.donation__sectionTitle}>Select Amount</h3>
          <div className={styles.donation__amounts}>
            {PRESET_AMOUNTS.map((amount) => (
              <button
                key={amount}
                type="button"
                className={`${styles.donation__amountBtn} ${
                  !isCustom && selectedAmount === amount ? styles["donation__amountBtn--active"] : ""
                }`}
                onClick={() => handlePresetClick(amount)}
              >
                ${amount}
              </button>
            ))}
            <div className={`${styles.donation__customWrap} ${isCustom ? styles["donation__customWrap--active"] : ""}`}>
              <span className={styles.donation__customPrefix}>$</span>
              <input
                type="number"
                placeholder="Other"
                className={styles.donation__customInput}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                onFocus={handleCustomFocus}
                min="1"
                aria-label="Custom donation amount"
              />
            </div>
          </div>
        </section>

        {/* Donor Info */}
        <section className={styles.donation__section}>
          <h3 className={styles.donation__sectionTitle}>Your Information</h3>

          <label className={styles.donation__checkbox}>
            <input
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => setIsAnonymous(e.target.checked)}
            />
            <span>Make my donation anonymous</span>
          </label>

          <div className={styles.donation__fields}>
            {!isAnonymous && (
              <>
                <input
                  type="text"
                  placeholder="First Name"
                  className={styles.donation__input}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required={!isAnonymous}
                  aria-label="First Name"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className={styles.donation__input}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required={!isAnonymous}
                  aria-label="Last Name"
                />
              </>
            )}
            <input
              type="email"
              placeholder="Email (for receipt)"
              className={`${styles.donation__input} ${isAnonymous ? styles["donation__input--full"] : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email"
            />
          </div>
        </section>

        {/* Message */}
        <section className={styles.donation__section}>
          <h3 className={styles.donation__sectionTitle}>Leave a Message <span className={styles.donation__optional}>(optional)</span></h3>
          <textarea
            placeholder="Share a message of support..."
            className={styles.donation__textarea}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            aria-label="Donation message"
          />
        </section>

        {/* Summary & Submit */}
        <div className={styles.donation__summary}>
          <div className={styles.donation__summaryRow}>
            <span>Donation Amount</span>
            <span className={styles.donation__summaryAmount}>
              {activeAmount > 0 ? `$${activeAmount.toLocaleString()}` : "—"}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className={styles.donation__submitBtn}
          disabled={activeAmount <= 0}
        >
          Donate ${activeAmount > 0 ? activeAmount.toLocaleString() : "0"}
        </button>
      </form>

      <EventCheckout
        isOpen={showCheckout}
        spaceEventId={eventId}
        tenantId={tenantId}
        type="donation"
        donationAmount={activeAmount}
        donorName={isAnonymous ? "Anonymous" : `${firstName} ${lastName}`}
        donorEmail={email}
        donorMessage={message || undefined}
        onClose={() => setShowCheckout(false)}
        onSuccess={() => {
          setShowCheckout(false);
          setSubmitted(true);
          onPaymentSuccess?.();
        }}
      />
    </div>
  );
};

export default DonationForm;
