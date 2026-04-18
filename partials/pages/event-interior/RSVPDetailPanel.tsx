"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRSVPForm, useRSVPResponses, useUpdateRSVPForm, type RSVPStatus, type RSVPVisibility, type RSVPAccess, type RSVPFormStatus } from "hooks/api/useRSVP";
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

interface EditValues {
  title: string;
  description: string;
  visibility: RSVPVisibility;
  access: RSVPAccess;
  pinned: boolean;
  status: RSVPFormStatus;
}

const RSVPDetailPanel = ({ formId, isAdmin, onClose }: RSVPDetailPanelProps): React.ReactElement => {
  const { form, loading: formLoading, refetch } = useRSVPForm(formId);
  const { responses, loading: responsesLoading } = useRSVPResponses(formId);
  const { updateForm, loading: updateLoading } = useUpdateRSVPForm();
  const [editing, setEditing] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { register, handleSubmit, reset } = useForm<EditValues>();

  useEffect(() => {
    if (form && editing) {
      reset({
        title: form.title,
        description: form.description ?? "",
        visibility: form.visibility,
        access: form.access,
        pinned: form.pinned,
        status: form.status,
      });
    }
  }, [form, editing, reset]);

  const attending = responses.filter((r) => r.status === "ATTENDING").length;
  const maybe = responses.filter((r) => r.status === "MAYBE").length;
  const declined = responses.filter((r) => r.status === "DECLINED").length;

  const onSave = async (values: EditValues): Promise<void> => {
    setSubmitError(null);
    try {
      await updateForm({
        formId,
        title: values.title,
        description: values.description || undefined,
        visibility: values.visibility,
        access: values.access,
        pinned: values.pinned,
        status: values.status,
      });
      await refetch();
      setEditing(false);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to save changes");
    }
  };

  return (
    <div className={styles.panel}>
      <div className={styles.panel__header}>
        <div className={styles.panel__titleRow}>
          <h2 className={styles.panel__title}>
            {formLoading ? "Loading..." : (form?.title ?? "RSVP")}
          </h2>
          <div className={styles.panel__titleActions}>
            {isAdmin && form && !editing && (
              <button
                type="button"
                className={styles.panel__editBtn}
                onClick={() => setEditing(true)}
                aria-label="Edit RSVP"
              >
                Edit
              </button>
            )}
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
        </div>

        {form && !editing && (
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

        {form && editing && (
          <form onSubmit={handleSubmit(onSave)} className={styles.panel__editForm}>
            <div className={styles.panel__editField}>
              <label className={styles.panel__editLabel}>Title</label>
              <input className={styles.panel__editInput} {...register("title", { required: true })} />
            </div>
            <div className={styles.panel__editField}>
              <label className={styles.panel__editLabel}>Description</label>
              <textarea className={styles.panel__editTextarea} rows={2} {...register("description")} />
            </div>
            <div className={styles.panel__editRow}>
              <div className={styles.panel__editField}>
                <label className={styles.panel__editLabel}>Visibility</label>
                <select className={styles.panel__editSelect} {...register("visibility")}>
                  <option value="BOTH">Space + Landing Page</option>
                  <option value="SPACE">Space Only</option>
                  <option value="LANDING_PAGE">Landing Page Only</option>
                </select>
              </div>
              <div className={styles.panel__editField}>
                <label className={styles.panel__editLabel}>Access</label>
                <select className={styles.panel__editSelect} {...register("access")}>
                  <option value="OPEN">Open</option>
                  <option value="PRIVATE">Private</option>
                </select>
              </div>
              <div className={styles.panel__editField}>
                <label className={styles.panel__editLabel}>Status</label>
                <select className={styles.panel__editSelect} {...register("status")}>
                  <option value="ACTIVE">Active</option>
                  <option value="CLOSED">Closed</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
              </div>
            </div>
            <label className={styles.panel__editCheckbox}>
              <input type="checkbox" {...register("pinned")} />
              <span>Pin above chat</span>
            </label>
            {submitError && <p className={styles.panel__editError}>{submitError}</p>}
            <div className={styles.panel__editActions}>
              <button type="button" className={styles.panel__cancelBtn} onClick={() => setEditing(false)}>
                Cancel
              </button>
              <button type="submit" className={styles.panel__saveBtn} disabled={updateLoading}>
                {updateLoading ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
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
