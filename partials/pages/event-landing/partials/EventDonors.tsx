"use client";

import { useMemo, useState } from "react";
import type { EventData, AccessLevel } from "data/events/types";
import AccessCodeGate from "./AccessCodeGate";
import DonationForm from "./DonationForm";
import styles from "./EventDonors.module.scss";

interface EventDonorsProps {
  event: EventData;
  accessLevel: AccessLevel;
  hasCodeAccess: boolean;
  onVerifyCode: (code: string) => boolean;
  showAmounts: boolean;
  onPaymentSuccess?: () => void;
}

const EventDonors = ({ event, accessLevel, hasCodeAccess, onVerifyCode, showAmounts, onPaymentSuccess }: EventDonorsProps): React.ReactElement => {
  const sortedDonors = useMemo(
    () => [...event.donors].sort((a, b) => b.amount - a.amount),
    [event.donors]
  );

  const totalDonated = useMemo(
    () => sortedDonors.reduce((sum, d) => sum + d.amount, 0),
    [sortedDonors]
  );

  const [showDonateForm, setShowDonateForm] = useState(false);

  // Gate: if access requires a code and user hasn't entered it, show the gate
  const isGated = accessLevel === "code" && !hasCodeAccess;

  if (isGated) {
    return (
      <AccessCodeGate
        onVerify={onVerifyCode}
        eventName={event.name}
        tabLabel="donors"
      />
    );
  }

  if (showDonateForm) {
    return (
      <DonationForm
        eventId={event.id}
        eventName={event.name}
        onBack={() => setShowDonateForm(false)}
        onPaymentSuccess={onPaymentSuccess}
      />
    );
  }

  return (
    <div className={styles.donors}>
      {/* Header with Total Raised */}
      <div className={styles.donors__header}>
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Generous Donors</h2>
          <p className="text-gray-600">
            {sortedDonors.length} donors have contributed
          </p>
        </div>
        <div className={styles.donors__totalCard}>
          <div className={styles.donors__totalLabel}>Total Raised</div>
          <div className={styles.donors__totalValue}>${totalDonated.toLocaleString()}</div>
        </div>
      </div>

      {/* Green Banner with Donate Button */}
      <div className={styles.donors__banner}>
        <div className={styles.donors__bannerIcon}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <div className={styles.donors__bannerContent}>
          <h3 className={styles.donors__bannerTitle}>Thank You to Our Supporters!</h3>
          <p className={styles.donors__bannerText}>
            Your generosity helps make this reunion possible
          </p>
        </div>
        <button type="button" className={styles.donors__bannerBtn} onClick={() => setShowDonateForm(true)}>Donate</button>
      </div>

      {/* Donor Cards Grid */}
      <div className={styles.donors__grid}>
        {sortedDonors.map((donor, i) => (
          <div key={donor.id} className={styles.donors__card}>
            <div className={styles.donors__cardTop}>
              <div className={styles.donors__cardAvatar}>
                {i < 3 ? (
                  <span className={styles.donors__cardMedal}>
                    {["🥇", "🥈", "🥉"][i]}
                  </span>
                ) : (
                  <span className={styles.donors__cardInitial}>
                    {donor.name.charAt(0)}
                  </span>
                )}
              </div>
              <div className={styles.donors__cardInfo}>
                <div className={styles.donors__cardName}>{donor.name}</div>
                <div className={styles.donors__cardDate}>{donor.date}</div>
              </div>
              <div className={styles.donors__cardAmount}>${donor.amount.toLocaleString()}</div>
            </div>
            {donor.message && (
              <div className={styles.donors__cardMessage}>
                &ldquo;{donor.message}&rdquo;
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Green CTA Footer */}
      <div className={styles.donors__cta}>
        <h3 className={styles.donors__ctaTitle}>Join Our Supporters!</h3>
        <p className={styles.donors__ctaText}>
          Your donation helps cover venue costs, activities, and keeps our family connected for years to come.
        </p>
        <button type="button" className={styles.donors__ctaBtn} onClick={() => setShowDonateForm(true)}>
          Make a Donation
        </button>
      </div>
    </div>
  );
};

export default EventDonors;
