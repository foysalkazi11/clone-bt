"use client";
import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGripVertical } from "@fortawesome/pro-solid-svg-icons";
import type { ProductFormData } from "./ProductForm.component";
import styles from "../../shop.module.scss";

// ── Sortable row ──────────────────────────────────────────────────

interface VariantRowProps {
  id: string;
  index: number;
  onRemove: () => void;
}

const SortableVariantRow = ({ id, index, onRemove }: VariantRowProps): React.ReactElement => {
  const {
    register,
    formState: { errors },
  } = useFormContext<ProductFormData>();

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const rowStyle: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={rowStyle} className={styles.variants__row}>
      <button
        type="button"
        className={styles.variants__grip}
        aria-label="Drag to reorder"
        {...attributes}
        {...listeners}
      >
        <FontAwesomeIcon icon={faGripVertical} />
      </button>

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
        onClick={onRemove}
      >
        ×
      </button>
    </div>
  );
};

// ── Main component ────────────────────────────────────────────────

export const ProductVariants = (): React.ReactElement => {
  const { fields, append, remove, move } = useFieldArray<ProductFormData>({
    name: "variants",
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = (event: DragEndEvent): void => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = fields.findIndex((f) => f.id === active.id);
    const newIndex = fields.findIndex((f) => f.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1) move(oldIndex, newIndex);
  };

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

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
          {fields.map((field, index) => (
            <SortableVariantRow
              key={field.id}
              id={field.id}
              index={index}
              onRemove={() => remove(index)}
            />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
};
