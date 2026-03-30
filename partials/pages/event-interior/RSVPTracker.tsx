"use client";

import React, { useState } from "react";
import { useUser } from "context/Auth.context";
import { RoleType } from "@type/graphql";
import { useRSVPForms, useRSVPResponses, useDeleteRSVPForm, type RSVPForm, type RSVPStatus } from "hooks/api/useRSVP";
import { useSpace } from "context/Space.context";
import RSVPCreateForm from "./RSVPCreateForm";
import RSVPDetailPanel from "./RSVPDetailPanel";
import styles from "./RSVPTracker.module.scss";

const STATUS_COLORS: Record<RSVPStatus, string> = {
  ATTENDING: "#15803d",
  DECLINED: "#991b1b",
  MAYBE: "#92400e",
  PENDING: "#6b7280",
};

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const RSVPTracker = (): React.ReactElement => {
  const { space } = useSpace();
  const user = useUser();
  const isAdmin = user.role === RoleType.Admin || user.role === RoleType.Owner;

  const [activeTab, setActiveTab] = useState<"current" | "past">("current");
  const [showCreate, setShowCreate] = useState(false);
  const [detailFormId, setDetailFormId] = useState<string | null>(null);

  const { forms, loading, refetch } = useRSVPForms(
    space._id,
    activeTab === "current" ? "ACTIVE" : "ARCHIVED",
  );

  const { deleteForm } = useDeleteRSVPForm();

  const handleDelete = async (formId: string): Promise<void> => {
    await deleteForm(formId);
    refetch();
  };

  const handleCreated = (): void => {
    setShowCreate(false);
    refetch();
  };

  if (detailFormId) {
    return (
      <RSVPDetailPanel
        formId={detailFormId}
        isAdmin={isAdmin}
        onClose={() => setDetailFormId(null)}
      />
    );
  }

  if (showCreate) {
    return (
      <RSVPCreateForm
        spaceId={space._id}
        onCreated={handleCreated}
        onCancel={() => setShowCreate(false)}
      />
    );
  }

  return (
    <div className={styles.tracker}>
      <div className={styles.tracker__header}>
        <h2 className={styles.tracker__title}>RSVP Tracker</h2>
        {isAdmin && (
          <button
            type="button"
            className={styles.tracker__createBtn}
            onClick={() => setShowCreate(true)}
            aria-label="Create new RSVP"
          >
            + Create
          </button>
        )}
      </div>

      {isAdmin && (
        <div className={styles.tracker__tabs}>
          <button
            type="button"
            className={`${styles.tracker__tab} ${activeTab === "current" ? styles["tracker__tab--active"] : ""}`}
            onClick={() => setActiveTab("current")}
          >
            Current
          </button>
          <button
            type="button"
            className={`${styles.tracker__tab} ${activeTab === "past" ? styles["tracker__tab--active"] : ""}`}
            onClick={() => setActiveTab("past")}
          >
            Past
          </button>
        </div>
      )}

      <div className={styles.tracker__list}>
        {loading && (
          <p className={styles.tracker__empty}>Loading RSVPs...</p>
        )}
        {!loading && forms.length === 0 && (
          <p className={styles.tracker__empty}>
            {activeTab === "current" ? "No active RSVPs" : "No past RSVPs"}
          </p>
        )}
        {forms.map((form) => (
          <RSVPFormRow
            key={form._id}
            form={form}
            isAdmin={isAdmin}
            onView={() => setDetailFormId(form._id)}
            onDelete={() => handleDelete(form._id)}
          />
        ))}
      </div>
    </div>
  );
};

interface RSVPFormRowProps {
  form: RSVPForm;
  isAdmin: boolean;
  onView: () => void;
  onDelete: () => void;
}

const RSVPFormRow = ({ form, isAdmin, onView, onDelete }: RSVPFormRowProps): React.ReactElement => {
  const count = form.responseCount ?? 0;

  return (
    <div className={styles.row} role="button" tabIndex={0} onClick={onView} onKeyDown={(e) => { if (e.key === "Enter") onView(); }}>
      <div className={styles.row__info}>
        <span className={styles.row__title}>{form.title}</span>
        {form.targetLabel && (
          <span className={styles.row__target}>{form.targetLabel}</span>
        )}
        {form.targetDate && (
          <span className={styles.row__date}>{formatDate(form.targetDate)}</span>
        )}
      </div>
      <div className={styles.row__meta}>
        <span className={styles.row__count}>{count} {count === 1 ? "response" : "responses"}</span>
        {form.pinned && (
          <span className={styles.row__pinBadge} title="Pinned above chat">📌</span>
        )}
        {isAdmin && (
          <button
            type="button"
            className={styles.row__deleteBtn}
            aria-label={`Delete ${form.title}`}
            onClick={(e) => { e.stopPropagation(); onDelete(); }}
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default RSVPTracker;
