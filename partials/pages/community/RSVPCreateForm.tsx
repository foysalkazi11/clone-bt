"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@apollo/client";
import { useCreateRSVPForm, type RSVPTargetType, type RSVPVisibility, type RSVPAccess } from "hooks/api/useRSVP";
import { GET_ALL_SPACE_EVENTS } from "@graphql/event.graphql";
import { GET_MEETUP_LIST } from "@graphql/meetup.graphql";
import { MeetStatusEnum } from "@type/graphql";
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
  targetId: string;
  targetLabel: string;
  targetDate: string;
  visibility: RSVPVisibility;
  access: RSVPAccess;
  pinned: boolean;
}

const RSVPCreateForm = ({ spaceId, onCreated, onCancel }: RSVPCreateFormProps): React.ReactElement => {
  const { createForm, loading } = useCreateRSVPForm();
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const { register, handleSubmit, watch, setValue, getValues, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      targetType: "EVENT",
      visibility: "BOTH",
      access: "OPEN",
      pinned: true,
    },
  });

  const targetType = watch("targetType");

  const { data: eventData, loading: eventsLoading } = useQuery(GET_ALL_SPACE_EVENTS, {
    variables: { spaceId },
    skip: !spaceId || targetType !== "EVENT",
    errorPolicy: "ignore",
  });

  const { data: meetupData, loading: meetupsLoading } = useQuery(GET_MEETUP_LIST, {
    variables: { input: { space: spaceId, limit: 20 } },
    skip: !spaceId || targetType !== "MEETUP",
    errorPolicy: "ignore",
  });

  const spaceEvents = eventData?.getAllSpaceEventsForASpace ?? [];
  const upcomingMeetups = (meetupData?.getMeetUpList ?? []).filter(
    (m: { meetStatus?: string | null }) =>
      m.meetStatus === MeetStatusEnum.Scheduled || m.meetStatus === MeetStatusEnum.Started,
  );

  const toDatetimeLocal = (raw?: string | null): string => {
    if (!raw) return "";
    const d = new Date(raw);
    if (isNaN(d.getTime())) return "";
    const pad = (n: number): string => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const handleTargetSelect = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const [id, name, rawDate] = e.target.value.split("||");
    setValue("targetId", id);
    setValue("targetLabel", name);
    if (rawDate) {
      setValue("targetDate", toDatetimeLocal(rawDate));
    }
    if (!getValues("title")) {
      setValue("title", name);
    }
  };

  const onSubmit = async (values: FormValues): Promise<void> => {
    setSubmitError(null);
    try {
      await createForm({
        spaceId,
        title: values.title,
        description: values.description || undefined,
        targetType: values.targetType,
        targetId: values.targetId || undefined,
        targetLabel: values.targetLabel || undefined,
        targetDate: values.targetDate ? new Date(values.targetDate).toISOString() : undefined,
        visibility: values.visibility,
        access: values.access,
        pinned: values.pinned,
      });
      onCreated();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to create RSVP");
    }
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
          <select
            className={styles.form__select}
            {...register("targetType")}
            onChange={(e) => {
              register("targetType").onChange(e);
              setValue("targetId", "");
              setValue("targetLabel", "");
            }}
          >
            <option value="EVENT">Event</option>
            <option value="MEETUP">Meetup</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        {targetType === "EVENT" && (
          <div className={styles.form__field}>
            <label className={styles.form__label}>Select Landing Page</label>
            <select
              className={styles.form__select}
              onChange={handleTargetSelect}
              defaultValue=""
              disabled={eventsLoading}
            >
              <option value="" disabled>
                {eventsLoading ? "Loading events..." : "Choose a landing page"}
              </option>
              {spaceEvents.map((ev: { _id: string; name: string; createdAtStringType?: string | null }) => (
                <option key={ev._id} value={`${ev._id}||${ev.name}||${ev.createdAtStringType ?? ""}`}>
                  {ev.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {targetType === "MEETUP" && (
          <div className={styles.form__field}>
            <label className={styles.form__label}>Select Meetup</label>
            <select
              className={styles.form__select}
              onChange={handleTargetSelect}
              defaultValue=""
              disabled={meetupsLoading}
            >
              <option value="" disabled>
                {meetupsLoading ? "Loading meetups..." : "Choose an upcoming meetup"}
              </option>
              {upcomingMeetups.map((m: { _id?: string | null; name?: string | null; meetStatus?: string | null; startedTime?: string | null; createdAt?: string | null }) => (
                <option key={m._id ?? ""} value={`${m._id ?? ""}||${m.name ?? ""}||${m.startedTime ?? m.createdAt ?? ""}`}>
                  {m.name ?? "Untitled"}{m.meetStatus === MeetStatusEnum.Started ? " · Live Now" : ""}
                </option>
              ))}
              {!meetupsLoading && upcomingMeetups.length === 0 && (
                <option value="" disabled>No upcoming meetups</option>
              )}
            </select>
          </div>
        )}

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

        {submitError && (
          <p className={styles.form__error}>{submitError}</p>
        )}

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
