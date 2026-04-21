"use client";
import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import type { ProductFormData } from "./ProductForm.component";
import styles from "../../shop.module.scss";

export const ProductVariants = (): React.ReactElement => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductFormData>();

  const { fields, append, remove } = useFieldArray<ProductFormData>({
    name: "variants",
  });

  return (
    <div className={styles.variants}>
      <div className={styles.variants__header}>
        <h3 className={styles.variants__title}>Variants</h3>
        <button
          type="button"
          className={styles.btnSecondary}
          onClick={() =>
            append({ label: "", priceDisplay: 0, inventory: undefined, sku: "", isAvailable: true })
          }
        >
          + Add Variant
        </button>
      </div>

      {fields.length === 0 && (
        <p className={styles.variants__empty}>
          No variants yet. Add at least one (e.g. &quot;One Size&quot;, &quot;Small / Black&quot;).
        </p>
      )}

      {fields.map((field, index) => (
        <div key={field.id} className={styles.variants__row}>
          <div className={styles.variants__field}>
            <label className={styles.label}>Label</label>
            <input
              type="text"
              placeholder="e.g. Large / Black"
              className={styles.input}
              {...register(`variants.${index}.label`)}
            />
            {errors.variants?.[index]?.label && (
              <span className={styles.fieldError}>
                {errors.variants[index]?.label?.message}
              </span>
            )}
          </div>

          <div className={styles.variants__field} style={{ maxWidth: 120 }}>
            <label className={styles.label}>Price ($)</label>
            <input
              type="number"
              min={0}
              step={0.01}
              placeholder="0.00"
              className={styles.input}
              {...register(`variants.${index}.priceDisplay`, { valueAsNumber: true })}
            />
          </div>

          <div className={styles.variants__field} style={{ maxWidth: 100 }}>
            <label className={styles.label}>Inventory</label>
            <input
              type="number"
              min={0}
              placeholder="∞"
              className={styles.input}
              {...register(`variants.${index}.inventory`, {
                setValueAs: (v) => (v === "" || v === null || v === undefined) ? undefined : parseInt(v, 10),
              })}
            />
          </div>

          <div className={styles.variants__field} style={{ maxWidth: 120 }}>
            <label className={styles.label}>SKU</label>
            <input
              type="text"
              placeholder="Optional"
              className={styles.input}
              {...register(`variants.${index}.sku`)}
            />
          </div>

          <div className={styles.variants__field} style={{ maxWidth: 80, alignItems: 'center' }}>
            <label className={styles.label}>Available</label>
            <input
              type="checkbox"
              className={styles.variants__checkbox}
              {...register(`variants.${index}.isAvailable`)}
            />
          </div>

          <button
            type="button"
            className={styles.variants__removeBtn}
            aria-label="Remove variant"
            onClick={() => remove(index)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};
