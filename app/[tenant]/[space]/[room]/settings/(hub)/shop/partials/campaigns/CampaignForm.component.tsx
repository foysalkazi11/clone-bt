"use client";
import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateCampaign, useUpdateCampaign, useHubProducts, useSetCampaignProductVisibility } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import { ProductPickerModal } from "partials/molecules/ProductPickerModal/ProductPickerModal.component";
import type { ShopCampaign } from "types/product.types";
import styles from "../../shop.module.scss";

// ── Eye icon ──────────────────────────────────────────────────────
const EyeIcon = ({ open }: { open: boolean }): React.ReactElement => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {open ? (
      <>
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ) : (
      <>
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </>
    )}
  </svg>
);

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
  const { setCampaignProductVisibility } = useSetCampaignProductVisibility();
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);

  // Per-product visibility within campaign; prefer campaign.products (has isVisible), fall back to productIds
  const [campaignProducts, setCampaignProducts] = useState<Array<{ productId: string; isVisible: boolean }>>(
    campaign
      ? (campaign.products?.length
          ? campaign.products
          : campaign.productIds.map(id => ({ productId: id, isVisible: true })))
      : []
  );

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
            value: d.type === "fixed" ? d.value / 100 : d.value,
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

  const syncFormProducts = (updated: Array<{ productId: string; isVisible: boolean }>): void => {
    setValue("productIds", updated.filter(p => p.isVisible).map(p => p.productId));
  };

  const handlePickerConfirm = (selectedIds: string[]): void => {
    setShowPicker(false);
    const existingIds = new Set(campaignProducts.map(p => p.productId));
    const newProducts = selectedIds
      .filter(id => !existingIds.has(id))
      .map(id => ({ productId: id, isVisible: true }));
    const merged = [...campaignProducts, ...newProducts];
    setCampaignProducts(merged);
    syncFormProducts(merged);
  };

  const handleToggleVisibility = (productId: string): void => {
    const updated = campaignProducts.map(p =>
      p.productId === productId ? { ...p, isVisible: !p.isVisible } : p
    );
    setCampaignProducts(updated);
    syncFormProducts(updated);
    // Persist to backend immediately for existing campaigns (optimistic local state already applied)
    if (campaign?._id) {
      const next = updated.find(p => p.productId === productId);
      if (next) {
        void setCampaignProductVisibility(campaign._id, productId, next.isVisible);
      }
    }
  };

  const handleRemoveProduct = (productId: string): void => {
    const updated = campaignProducts.filter(p => p.productId !== productId);
    setCampaignProducts(updated);
    syncFormProducts(updated);
  };

  const visibleProductIds = campaignProducts.filter(p => p.isVisible).map(p => p.productId);
  const pickerProducts = products.filter(p => !campaignProducts.some(cp => cp.productId === p._id));

  const onSubmit = async (data: CampaignFormData): Promise<void> => {
    setServerError(null);
    const discounts = data.discounts.map((d) => ({
      scope: d.scope,
      productId: d.productId || undefined,
      type: d.type,
      value: d.type === "fixed" ? Math.round(d.value * 100) : d.value,
    }));

    try {
      const saved = isEdit
        ? await updateCampaign(campaign!._id, {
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
            spaceId: forcedSpaceId ?? null,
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
      {!forcedSpaceId && (
        <div className={styles.scopeTag}>
          <span className={styles.badge}>Hub-wide</span>
          <span className={styles.fieldHint}>
            Visible across all spaces. Create space-scoped campaigns from within each space.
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
        <label className={styles.checkboxLabel}>
          <input type="checkbox" {...register("isActive")} />
          Campaign is active
        </label>
      </div>

      {/* Products */}
      <div className={styles.field}>
        <div className={styles.variants__header}>
          <label className={styles.label}>Products in this campaign</label>
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() => setShowPicker(true)}
            disabled={pickerProducts.length === 0}
          >
            + Add Products
          </button>
        </div>

        {errors.productIds && (
          <span className={styles.fieldError}>{errors.productIds.message}</span>
        )}

        {campaignProducts.length === 0 ? (
          <p className={styles.empty} style={{ padding: '1rem 0', textAlign: 'left' }}>
            No products yet.{' '}
            {pickerProducts.length > 0 && (
              <button type="button" className={styles.linkBtn} onClick={() => setShowPicker(true)}>
                Add from hub catalog
              </button>
            )}
          </p>
        ) : (
          <div className={styles.campaignProductList}>
            {campaignProducts.map(({ productId, isVisible }) => {
              const product = products.find(p => p._id === productId);
              if (!product) return null;
              return (
                <div
                  key={productId}
                  className={`${styles.campaignProductRow}${!isVisible ? ` ${styles['campaignProductRow--hidden']}` : ''}`}
                >
                  {product.images?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.images[0]} alt="" className={styles.campaignProductRow__thumb} />
                  ) : (
                    <div className={styles.campaignProductRow__thumbPlaceholder} />
                  )}

                  <div className={styles.campaignProductRow__info}>
                    <div className={styles.campaignProductRow__name}>{product.name}</div>
                    <div className={styles.campaignProductRow__meta}>
                      ${(product.basePrice / 100).toFixed(2)}
                      {' · '}
                      <span className={styles.badge}>{product.fulfillmentType}</span>
                    </div>
                  </div>

                  <div className={styles.campaignProductRow__actions}>
                    <button
                      type="button"
                      className={`${styles.eyeBtn}${isVisible ? ` ${styles['eyeBtn--on']}` : ''}`}
                      onClick={() => handleToggleVisibility(productId)}
                      aria-label={isVisible ? `Hide ${product.name} from campaign` : `Show ${product.name} in campaign`}
                      title={isVisible ? 'Visible — click to hide' : 'Hidden — click to show'}
                    >
                      <EyeIcon open={isVisible} />
                    </button>

                    <button
                      type="button"
                      className={styles.removeBtn}
                      onClick={() => handleRemoveProduct(productId)}
                      aria-label={`Remove ${product.name} from campaign`}
                      title="Remove from campaign"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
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
                {visibleProductIds.map(pid => {
                  const p = products.find(pr => pr._id === pid);
                  return p ? (
                    <option key={p._id} value={p._id}>{p.name}</option>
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

      {showPicker && (
        <ProductPickerModal
          products={pickerProducts}
          onConfirm={handlePickerConfirm}
          onClose={() => setShowPicker(false)}
          title="Add Products to Campaign"
        />
      )}
    </form>
  );
};
