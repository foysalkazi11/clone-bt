"use client";

import React from "react";
import { useRSVPForm, useRSVPResponses, type RSVPStatus } from "hooks/api/useRSVP";
import styles from "./RSVPDetailPanel.module.scss";

interface RSVPDetailPanelProps {
  formId: string;
  isAdmin: boolean;
  onClose: () => void;
}

const STATUS_LABELS: Record<RSVPStatus, string> = {
  ATTENDING: "Attending",
  DECLINED: "Declined",
  MAYBE: "Maybe",
  PENDING: "Pending",
};

const STATUS_COLORS: Record<RSVPStatus, string> = {
  ATTENDING: "#15803d",
  DECLINED: "#991b1b",
  MAYBE: "#92400e",
  PENDING: "#6b7280",
};

const STATUS_BG: Record<RSVPStatus, string> = {
  ATTENDING: "#dcfce7",
  DECLINED: "#fee2e2",
  MAYBE: "#fef3c7",
  PENDING: "#f3f4f6",
};

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}

function getInitials(name: string): string {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

const AVATAR_COLORS = ["#2dd4bf", "#fb923c", "#818cf8", "#f472b6", "#34d399", "#fbbf24"];

const RSVPDetailPanel = ({ formId, isAdmin, onClose }: RSVPDetailPanelProps): React.ReactElement => {
  const { form, loading: formLoading } = useRSVPForm(formId);
  const { responses, loading: responsesLoading } = useRSVPResponses(formId);

  const attending = responses.filter((r) => r.status === "ATTENDING").length;
  const maybe = responses.filter((r) => r.status === "MAYBE").length;
  const declined = responses.filter((r) => r.status === "DECLINED").length;

  return (
    <div className={styles.panel}>
      <div className={styles.panel__header}>
        <div className={styles.panel__titleRow}>
          <h2 className={styles.panel__title}>
            {formLoading ? "Loading..." : (form?.title ?? "RSVP")}
          </h2>
          <button
            type="button"
            className={styles.panel__closeBtn}
            onClick={onClose}
            aria-label="Close"
          >
            <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {form && (
          <>
            {form.targetLabel && (
              <p className={styles.panel__meta}>{form.targetLabel}</p>
            )}
            {form.targetDate && (
              <p className={styles.panel__date}>{formatDate(form.targetDate)}</p>
            )}
            <div className={styles.panel__badges}>
              <span className={styles.panel__badge}>{form.access}</span>
              <span className={styles.panel__badge}>{form.visibility.replace("_", " ")}</span>
              {form.pinned && <span className={styles.panel__badge}>📌 Pinned</span>}
            </div>
          </>
        )}

        {/* Summary counts */}
        {responses.length > 0 && (
          <div className={styles.panel__summary}>
            <div className={styles.panel__summaryItem} style={{ color: STATUS_COLORS.ATTENDING }}>
              <span className={styles.panel__summaryCount}>{attending}</span>
              <span>Attending</span>
            </div>
            <div className={styles.panel__summaryItem} style={{ color: STATUS_COLORS.MAYBE }}>
              <span className={styles.panel__summaryCount}>{maybe}</span>
              <span>Maybe</span>
            </div>
            <div className={styles.panel__summaryItem} style={{ color: STATUS_COLORS.DECLINED }}>
              <span className={styles.panel__summaryCount}>{declined}</span>
              <span>Declined</span>
            </div>
          </div>
        )}
      </div>

      <div className={styles.panel__list}>
        {responsesLoading && (
          <p className={styles.panel__empty}>Loading responses...</p>
        )}
        {!responsesLoading && responses.length === 0 && (
          <p className={styles.panel__empty}>No responses yet</p>
        )}
        {responses.map((response, i) => (
          <div key={response._id} className={styles.panel__row}>
            <div
              className={styles.panel__avatar}
              style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
            >
              {getInitials(response.name)}
            </div>
            <div className={styles.panel__rowInfo}>
              <span className={styles.panel__name}>{response.name}</span>
              <span className={styles.panel__rowDate}>{formatDate(response.updatedAt)}</span>
            </div>
            <span
              className={styles.panel__status}
              style={{
                background: STATUS_BG[response.status],
                color: STATUS_COLORS[response.status],
              }}
            >
              {STATUS_LABELS[response.status]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RSVPDetailPanel;
