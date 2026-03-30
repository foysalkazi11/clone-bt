"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useCreateRSVPForm, type RSVPTargetType, type RSVPVisibility, type RSVPAccess } from "hooks/api/useRSVP";
import styles from "./RSVPCreateForm.module.scss";

interface RSVPCreateFormProps {
  spaceId: string;
  onCreated: () => void;
  onCancel: () => void;
}

interface FormValues {
  title: string;
  description: string;
  targetType: RSVPTargetType;
  targetLabel: string;
  targetDate: string;
  visibility: RSVPVisibility;
  access: RSVPAccess;
  pinned: boolean;
}

const RSVPCreateForm = ({ spaceId, onCreated, onCancel }: RSVPCreateFormProps): React.ReactElement => {
  const { createForm, loading } = useCreateRSVPForm();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      targetType: "EVENT",
      visibility: "BOTH",
      access: "OPEN",
      pinned: true,
    },
  });

  const targetType = watch("targetType");

  const onSubmit = async (values: FormValues): Promise<void> => {
    await createForm({
      spaceId,
      title: values.title,
      description: values.description || undefined,
      targetType: values.targetType,
      targetLabel: values.targetLabel || undefined,
      targetDate: values.targetDate || undefined,
      visibility: values.visibility,
      access: values.access,
      pinned: values.pinned,
    });
    onCreated();
  };

  return (
    <div className={styles.form}>
      <div className={styles.form__header}>
        <button type="button" className={styles.form__back} onClick={onCancel} aria-label="Back">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className={styles.form__title}>Create RSVP</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form__body}>

        <div className={styles.form__field}>
          <label className={styles.form__label}>Title *</label>
          <input
            className={styles.form__input}
            placeholder="e.g. Family Reunion 2026"
            {...register("title", { required: "Title is required" })}
          />
          {errors.title && <span className={styles.form__error}>{errors.title.message}</span>}
        </div>

        <div className={styles.form__field}>
          <label className={styles.form__label}>Description</label>
          <textarea
            className={styles.form__textarea}
            placeholder="Optional details..."
            rows={3}
            {...register("description")}
          />
        </div>

        <div className={styles.form__field}>
          <label className={styles.form__label}>Linked to</label>
          <select className={styles.form__select} {...register("targetType")}>
            <option value="EVENT">Event</option>
            <option value="MEETUP">Meetup</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        {targetType === "OTHER" && (
          <div className={styles.form__field}>
            <label className={styles.form__label}>Label</label>
            <input
              className={styles.form__input}
              placeholder="e.g. Friday Night Dinner"
              {...register("targetLabel")}
            />
          </div>
        )}

        <div className={styles.form__field}>
          <label className={styles.form__label}>Date</label>
          <input
            type="datetime-local"
            className={styles.form__input}
            {...register("targetDate")}
          />
        </div>

        <div className={styles.form__row}>
          <div className={styles.form__field}>
            <label className={styles.form__label}>Visibility</label>
            <select className={styles.form__select} {...register("visibility")}>
              <option value="BOTH">Space + Landing Page</option>
              <option value="SPACE">Space Only</option>
              <option value="LANDING_PAGE">Landing Page Only</option>
            </select>
          </div>

          <div className={styles.form__field}>
            <label className={styles.form__label}>Access</label>
            <select className={styles.form__select} {...register("access")}>
              <option value="OPEN">Open</option>
              <option value="PRIVATE">Private</option>
            </select>
          </div>
        </div>

        <label className={styles.form__checkbox}>
          <input type="checkbox" {...register("pinned")} />
          <span>Pin above chat</span>
        </label>

        <div className={styles.form__actions}>
          <button type="button" className={styles.form__cancelBtn} onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className={styles.form__submitBtn} disabled={loading}>
            {loading ? "Creating..." : "Create RSVP"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RSVPCreateForm;
