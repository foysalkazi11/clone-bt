"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { useUser } from "context/Auth.context";
import { useHubFeaturedCards, useFeaturedCardMutations } from "hooks/api/useFeaturedCards";
import type { FeaturedCard, FeaturedCardType } from "types/featuredCard.types";
import styles from "./FeaturedCardsAdmin.module.scss";

// ── Form schema ───────────────────────────────────────────────────────────────

const CARD_TYPES: FeaturedCardType[] = ["JOIN", "RSVP", "SHOP", "ANNOUNCEMENT"];

const schema = z.object({
  cardType: z.enum(["JOIN", "RSVP", "SHOP", "ANNOUNCEMENT"]),
  title: z.string().min(1, "Title required"),
  subtitle: z.string().optional(),
  ctaLabel: z.string().optional(),
  targetUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  isActive: z.boolean().default(true),
  dismissible: z.boolean().default(true),
  displayOrder: z.number().int().min(0).default(0),
});

type FormData = z.infer<typeof schema>;

// ── Card form ─────────────────────────────────────────────────────────────────

interface CardFormProps {
  card?: FeaturedCard;
  spaceId: string;
  tenantId: string;
  onSave: () => void;
  onCancel: () => void;
}

const CardForm = ({ card, spaceId, tenantId, onSave, onCancel }: CardFormProps): React.ReactElement => {
  const isEdit = !!card;
  const { createCard, updateCard } = useFeaturedCardMutations();
  const [serverError, setServerError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: card
      ? {
          cardType: card.cardType,
          title: card.title,
          subtitle: card.subtitle ?? "",
          ctaLabel: card.ctaLabel ?? "",
          targetUrl: card.targetUrl ?? "",
          isActive: card.isActive,
          dismissible: card.dismissible,
          displayOrder: card.displayOrder,
        }
      : {
          cardType: "ANNOUNCEMENT",
          title: "",
          subtitle: "",
          ctaLabel: "",
          targetUrl: "",
          isActive: true,
          dismissible: true,
          displayOrder: 0,
        },
  });

  const onSubmit = async (data: FormData): Promise<void> => {
    setServerError(null);
    setSaving(true);
    try {
      const input = {
        cardType: data.cardType,
        title: data.title,
        subtitle: data.subtitle || undefined,
        ctaLabel: data.ctaLabel || undefined,
        targetUrl: data.targetUrl || undefined,
        isActive: data.isActive,
        dismissible: data.dismissible,
        displayOrder: data.displayOrder,
      };
      if (isEdit) {
        await updateCard(card!._id, input);
      } else {
        await createCard({ ...input, spaceId, tenantId });
      }
      onSave();
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
      <h2 className={styles.form__title}>{isEdit ? "Edit Card" : "New Featured Card"}</h2>

      <div className={styles.field}>
        <label className={styles.label}>Card Type</label>
        <select className={styles.select} {...register("cardType")}>
          {CARD_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Title</label>
        <input
          type="text"
          className={`${styles.input}${errors.title ? ` ${styles["input--error"]}` : ""}`}
          {...register("title")}
        />
        {errors.title && <span className={styles.fieldError}>{errors.title.message}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Subtitle</label>
        <input type="text" className={styles.input} {...register("subtitle")} />
      </div>

      <div className={`${styles["field--row"]}`}>
        <div className={styles.field}>
          <label className={styles.label}>CTA Label</label>
          <input type="text" placeholder="e.g. Join Now" className={styles.input} {...register("ctaLabel")} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Target URL</label>
          <input type="url" placeholder="https://…" className={`${styles.input}${errors.targetUrl ? ` ${styles["input--error"]}` : ""}`} {...register("targetUrl")} />
          {errors.targetUrl && <span className={styles.fieldError}>{errors.targetUrl.message}</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Display Order</label>
        <input
          type="number"
          min={0}
          className={styles.input}
          style={{ maxWidth: 100 }}
          {...register("displayOrder", { valueAsNumber: true })}
        />
        <span className={styles.fieldHint}>Lower numbers appear first.</span>
      </div>

      <div className={styles.field}>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" {...register("isActive")} />
          Active (visible to members)
        </label>
        <label className={styles.checkboxLabel}>
          <input type="checkbox" {...register("dismissible")} />
          Dismissible (members can hide this card)
        </label>
      </div>

      {serverError && <div className={styles.error}>{serverError}</div>}

      <div className={styles.form__actions}>
        <button type="button" className={styles.btnOutline} onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className={styles.btnPrimary} disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Card"}
        </button>
      </div>
    </form>
  );
};

// ── Main admin component ───────────────────────────────────────────────────────

const TYPE_LABEL: Record<FeaturedCardType, string> = {
  JOIN: "Join",
  RSVP: "RSVP",
  SHOP: "Shop",
  ANNOUNCEMENT: "Announcement",
};

const FeaturedCardsAdmin = (): React.ReactElement => {
  const { id: spaceId } = useSpace();
  const { id: tenantId } = useTenant();
  const user = useUser();
  const userId = user?.id ?? "";

  const { cards, loading, error, refetch } = useHubFeaturedCards(spaceId, tenantId, userId);
  const { deleteCard, updateCard } = useFeaturedCardMutations();

  const [editing, setEditing] = useState<FeaturedCard | null>(null);
  const [creating, setCreating] = useState(false);

  const handleDelete = async (id: string): Promise<void> => {
    if (!window.confirm("Delete this card? This cannot be undone.")) return;
    await deleteCard(id);
    refetch();
  };

  const handleToggleActive = async (card: FeaturedCard): Promise<void> => {
    await updateCard(card._id, { isActive: !card.isActive });
    refetch();
  };

  const handleSave = (): void => {
    setEditing(null);
    setCreating(false);
    refetch();
  };

  const handleBack = (): void => {
    setEditing(null);
    setCreating(false);
  };

  if (creating || editing) {
    return (
      <>
        <div className={styles.formNav}>
          <button type="button" className={styles.backBtn} onClick={handleBack}>
            ← Featured Cards
          </button>
        </div>
        <CardForm
          card={editing ?? undefined}
          spaceId={spaceId}
          tenantId={tenantId}
          onSave={handleSave}
          onCancel={handleBack}
        />
      </>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.panel__toolbar}>
        <button type="button" className={styles.btnPrimary} onClick={() => setCreating(true)}>
          + New Card
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading cards…</div>
      ) : cards.length === 0 ? (
        <div className={styles.empty}>
          No featured cards yet.{" "}
          <button type="button" className={styles.linkBtn} onClick={() => setCreating(true)}>
            Create your first card
          </button>
        </div>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Order</th>
              <th>Status</th>
              <th className={styles["table__actions"]}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card) => (
              <tr key={card._id}>
                <td>
                  <div className={styles.table__name}>{card.title}</div>
                  {card.subtitle && (
                    <div className={styles.table__sub}>{card.subtitle}</div>
                  )}
                </td>
                <td>
                  <span className={`${styles.badge} ${styles[`badge--${card.cardType.toLowerCase()}`]}`}>
                    {TYPE_LABEL[card.cardType]}
                  </span>
                </td>
                <td>{card.displayOrder}</td>
                <td>
                  <span className={`${styles.statusBadge} ${card.isActive ? styles["statusBadge--active"] : styles["statusBadge--inactive"]}`}>
                    {card.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className={styles["table__actions"]}>
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={() => setEditing(card)}
                    aria-label={`Edit ${card.title}`}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={() => void handleToggleActive(card)}
                    aria-label={card.isActive ? `Deactivate ${card.title}` : `Activate ${card.title}`}
                  >
                    {card.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    type="button"
                    className={`${styles.actionBtn} ${styles["actionBtn--danger"]}`}
                    onClick={() => void handleDelete(card._id)}
                    aria-label={`Delete ${card.title}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default FeaturedCardsAdmin;
