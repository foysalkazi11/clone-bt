"use client";

import React, { useState, useEffect } from "react";
import { useUser } from "context/Auth.context";
import { useRespondToRSVP, useRSVPResponses, type RSVPForm, type RSVPResponse, type RSVPStatus } from "hooks/api/useRSVP";
import styles from "./RSVPCard.module.scss";

interface RSVPCardProps {
  form: RSVPForm;
  onViewList?: (formId: string) => void;
  onResponded?: () => void;
  /** Deep link URL for sharing this RSVP — enables copy link button */
  shareUrl?: string;
}

const STATUS_LABELS: Record<RSVPStatus, string> = {
  ATTENDING: "Attending",
  DECLINED: "Declined",
  MAYBE: "Maybe",
  PENDING: "Pending",
};

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const RSVPCard = ({
  form,
  onViewList,
  onResponded,
  shareUrl,
}: RSVPCardProps): React.ReactElement => {
  const user = useUser();
  const { respond, loading } = useRespondToRSVP();
  const { responses, refetch: refetchResponses } = useRSVPResponses(form._id);

  const myResponse = responses.find((r) => r.userId === user.id) ?? null;

  const [localStatus, setLocalStatus] = useState<RSVPStatus | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync localStatus from fetched response (persists across refreshes)
  useEffect(() => {
    if (myResponse?.status && myResponse.status !== "PENDING") {
      setLocalStatus(myResponse.status);
    }
  }, [myResponse?.status]);

  const hasResponded = !!localStatus && localStatus !== "PENDING";
  const count = form.responseCount ?? 0;

  const handleCopyLink = async (e: React.MouseEvent): Promise<void> => {
    e.stopPropagation();
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRespond = async (status: RSVPStatus): Promise<void> => {
    if (!user.existInTenant) return;
    setShowOptions(false);
    setLocalStatus(status);
    await respond(form._id, status);
    await refetchResponses();
    onResponded?.();
  };

  return (
    <div className={styles.card}>
      <div className={styles.card__left}>
        <div className={styles.card__icon}>
          <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <div className={styles.card__text}>
          <h3 className={styles.card__label}>RSVP</h3>
          <p className={styles.card__title}>{form.title}</p>
        </div>
      </div>

      <div className={styles.card__right}>
        {shareUrl && (
          <button
            type="button"
            className={`${styles.card__copyBtn}${copied ? ` ${styles["card__copyBtn--copied"]}` : ""}`}
            onClick={handleCopyLink}
            aria-label={copied ? "Link copied" : "Copy RSVP link"}
            title={copied ? "Copied!" : "Copy link"}
          >
            {copied ? (
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
            )}
          </button>
        )}
        {form.targetDate && (
          <span className={styles.card__date}>{formatDate(form.targetDate)}</span>
        )}
        {count > 0 && (
          <button
            type="button"
            className={styles.card__count}
            onClick={() => onViewList?.(form._id)}
            aria-label={`View ${count} responses`}
          >
            {count} {count === 1 ? "response" : "responses"}
          </button>
        )}

        {hasResponded ? (
          <div className={styles.card__confirmed}>
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <span>{STATUS_LABELS[localStatus!]}</span>
            <button
              type="button"
              className={styles.card__change}
              onClick={() => setShowOptions(true)}
              aria-label="Edit RSVP"
            >
              Edit
            </button>
          </div>
        ) : (
          <div className={styles.card__actions}>
            {showOptions ? (
              <>
                <button type="button" className={`${styles.card__btn} ${styles["card__btn--attending"]}`} onClick={() => handleRespond("ATTENDING")} disabled={loading}>Yes</button>
                <button type="button" className={`${styles.card__btn} ${styles["card__btn--maybe"]}`} onClick={() => handleRespond("MAYBE")} disabled={loading}>Maybe</button>
                <button type="button" className={`${styles.card__btn} ${styles["card__btn--declined"]}`} onClick={() => handleRespond("DECLINED")} disabled={loading}>No</button>
              </>
            ) : (
              <button
                type="button"
                className={styles.card__rsvpBtn}
                onClick={() => user.existInTenant ? setShowOptions(true) : undefined}
                disabled={!user.existInTenant || loading}
                aria-label="RSVP to this event"
              >
                RSVP
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RSVPCard;
