"use client";
import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateCampaign, useUpdateCampaign, useHubProducts } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import type { ShopCampaign } from "types/product.types";
import styles from "../../shop.module.scss";

// ── Schema ────────────────────────────────────────────────────

const discountSchema = z.object({
  scope: z.enum(["group", "product"]),
  productId: z.string().optional(),
  type: z.enum(["percent", "fixed"]),
  value: z.number().min(0),
});

const schema = z.object({
  name: z.string().min(1, "Name required"),
  description: z.string().optional(),
  productIds: z.array(z.string()).min(1, "Select at least one product"),
  discounts: z.array(discountSchema),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  isActive: z.boolean().default(true),
});

type CampaignFormData = z.infer<typeof schema>;

// ── Props ─────────────────────────────────────────────────────

interface CampaignFormProps {
  campaign?: ShopCampaign;
  /**
   * When set, this campaign is space-scoped to the given spaceId.
   * Scope UI is hidden and spaceId is sent on create.
   * When absent, campaign is hub-wide (spaceId = null).
   */
  forcedSpaceId?: string;
  onSave: (campaign: ShopCampaign) => void;
  onCancel: () => void;
}

// ── Component ─────────────────────────────────────────────────

export const CampaignForm = ({
  campaign,
  forcedSpaceId,
  onSave,
  onCancel,
}: CampaignFormProps): React.ReactElement => {
  const isEdit = !!campaign;
  const { id: tenantId } = useTenant();
  const { products } = useHubProducts(tenantId, "ACTIVE");
  const { createCampaign, loading: creating } = useCreateCampaign();
  const { updateCampaign, loading: updating } = useUpdateCampaign();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    control,
  } = useForm<CampaignFormData>({
    resolver: zodResolver(schema),
    defaultValues: campaign
      ? {
          name: campaign.name,
          description: campaign.description ?? "",
          productIds: campaign.productIds,
          discounts: campaign.discounts.map((d) => ({
            scope: d.scope,
            productId: d.productId ?? "",
            type: d.type,
            value: d.type === "fixed" ? d.value / 100 : d.value, // display dollars for fixed
          })),
          startDate: campaign.startDate ? campaign.startDate.slice(0, 10) : "",
          endDate: campaign.endDate ? campaign.endDate.slice(0, 10) : "",
          isActive: campaign.isActive,
        }
      : {
          name: "",
          description: "",
          productIds: [],
          discounts: [],
          startDate: "",
          endDate: "",
          isActive: true,
        },
  });

  const { fields: discountFields, append: addDiscount, remove: removeDiscount } = useFieldArray({
    control,
    name: "discounts",
  });

  const selectedProductIds = watch("productIds");

  const toggleProduct = (productId: string): void => {
    const current = selectedProductIds ?? [];
    setValue(
      "productIds",
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  };

  const onSubmit = async (data: CampaignFormData): Promise<void> => {
    setServerError(null);
    const discounts = data.discounts.map((d) => ({
      scope: d.scope,
      productId: d.productId || undefined,
      type: d.type,
      value: d.type === "fixed" ? Math.round(d.value * 100) : d.value, // convert back to cents
    }));

    try {
      const saved = isEdit
        ? await updateCampaign(campaign!._id, {
            // tenantId and spaceId are NOT included — backend UpdateCampaignInput doesn't accept them
            name: data.name,
            description: data.description || undefined,
            productIds: data.productIds,
            discounts,
            startDate: data.startDate || undefined,
            endDate: data.endDate || undefined,
            isActive: data.isActive,
          })
        : await createCampaign({
            tenantId,
            spaceId: forcedSpaceId ?? null, // null = hub-wide, string = space-scoped
            name: data.name,
            description: data.description || undefined,
            productIds: data.productIds,
            discounts,
            startDate: data.startDate || undefined,
            endDate: data.endDate || undefined,
            isActive: data.isActive,
          });
      // Temporary debug — remove after spaceId bug is confirmed resolved
      console.debug('[CampaignForm] saved campaign spaceId:', saved.spaceId, '| expected:', forcedSpaceId ?? null);
      onSave(saved);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Save failed");
    }
  };

  const loading = creating || updating;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
      <h2 className={styles.form__title}>{isEdit ? "Edit Campaign" : "New Campaign"}</h2>

      {/* Scope — read-only indicator, determined by context */}
      {forcedSpaceId ? null : (
        <div className={styles.field}>
          <label className={styles.label}>
            <input type="checkbox" checked readOnly style={{ marginRight: 8 }} />
            Hub-wide (visible across all spaces)
          </label>
          <span className={styles.fieldHint}>
            Hub campaigns are always hub-wide. Create space campaigns from within each space.
          </span>
        </div>
      )}

      <div className={styles.field}>
        <label className={styles.label}>Campaign Name</label>
        <input
          type="text"
          className={`${styles.input}${errors.name ? ` ${styles["input--error"]}` : ""}`}
          {...register("name")}
        />
        {errors.name && <span className={styles.fieldError}>{errors.name.message}</span>}
      </div>

      <div className={styles.field}>
        <label className={styles.label}>Description</label>
        <textarea rows={2} className={styles.textarea} {...register("description")} />
      </div>

      <div className={`${styles["field--row"]}`}>
        <div className={styles.field}>
          <label className={styles.label}>Start Date</label>
          <input type="date" className={styles.input} {...register("startDate")} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>End Date</label>
          <input type="date" className={styles.input} {...register("endDate")} />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label}>
          <input type="checkbox" {...register("isActive")} style={{ marginRight: 8 }} />
          Active (visible to members)
        </label>
      </div>

      {/* Product picker */}
      <div className={styles.field}>
        <label className={styles.label}>Products in this campaign</label>
        {errors.productIds && (
          <span className={styles.fieldError}>{errors.productIds.message}</span>
        )}
        <div className={styles.productPicker}>
          {products.length === 0 && (
            <p className={styles.empty}>No active products yet. Create products first.</p>
          )}
          {products.map((product) => (
            <label key={product._id} className={styles.productPicker__item}>
              <input
                type="checkbox"
                checked={selectedProductIds?.includes(product._id) ?? false}
                onChange={() => toggleProduct(product._id)}
              />
              <span className={styles.productPicker__name}>{product.name}</span>
              <span className={styles.productPicker__price}>
                ${(product.basePrice / 100).toFixed(2)}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Discounts */}
      <div className={styles.field}>
        <div className={styles.variants__header}>
          <label className={styles.label}>Discounts</label>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() =>
              addDiscount({ scope: "group", productId: "", type: "percent", value: 0 })
            }
          >
            + Add Discount
          </button>
        </div>

        {discountFields.map((field, index) => (
          <div key={field.id} className={styles.discount__row}>
            <select className={styles.select} {...register(`discounts.${index}.scope`)}>
              <option value="group">Group (all products)</option>
              <option value="product">Per product</option>
            </select>

            {watch(`discounts.${index}.scope`) === "product" && (
              <select className={styles.select} {...register(`discounts.${index}.productId`)}>
                <option value="">Select product</option>
                {(selectedProductIds ?? []).map((pid) => {
                  const p = products.find((pr) => pr._id === pid);
                  return p ? (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ) : null;
                })}
              </select>
            )}

            <select className={styles.select} {...register(`discounts.${index}.type`)}>
              <option value="percent">% off</option>
              <option value="fixed">$ off (fixed)</option>
            </select>

            <input
              type="number"
              min={0}
              step={watch(`discounts.${index}.type`) === "percent" ? 1 : 0.01}
              max={watch(`discounts.${index}.type`) === "percent" ? 100 : undefined}
              placeholder={watch(`discounts.${index}.type`) === "percent" ? "e.g. 10" : "e.g. 5.00"}
              className={styles.input}
              style={{ maxWidth: 100 }}
              {...register(`discounts.${index}.value`, { valueAsNumber: true })}
            />

            <button
              type="button"
              className={styles.variants__removeBtn}
              onClick={() => removeDiscount(index)}
              aria-label="Remove discount"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {serverError && <div className={styles.error}>{serverError}</div>}

      <div className={styles.form__actions}>
        <button
          type="button"
          className={styles.btnOutline}
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
        <button type="submit" className={styles.btnPrimary} disabled={loading}>
          {loading ? "Saving..." : isEdit ? "Save Changes" : "Create Campaign"}
        </button>
      </div>
    </form>
  );
};
