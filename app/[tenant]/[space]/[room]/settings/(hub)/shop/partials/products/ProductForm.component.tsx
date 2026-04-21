"use client";
import React, { useState, useRef, useCallback } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useCreateProduct, useUpdateProduct } from "hooks/api/useShop";
import { ProductVariants } from "./ProductVariants.component";
import { uploadImageByPath } from "utils/image/uploadImage";
import type { Product, ProductFulfillmentType } from "types/product.types";
import styles from "../../shop.module.scss";

// ── Sortable image thumbnail ──────────────────────────────────

interface SortableImageThumbProps {
  id: string;
  img: File | string;
  index: number;
  onRemove: () => void;
}

const SortableImageThumb = ({ id, img, index, onRemove }: SortableImageThumbProps): React.ReactElement => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  return (
    <div
      ref={setNodeRef}
      className={styles.imageGridThumb}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        cursor: 'grab',
        touchAction: 'none',
      }}
      {...attributes}
      {...listeners}
    >
      <img
        src={img instanceof File ? URL.createObjectURL(img) : img}
        alt={`Product image ${index + 1}`}
        draggable={false}
      />
      <button
        type="button"
        className={styles.imageGridRemove}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={onRemove}
        aria-label="Remove image"
      >
        ×
      </button>
      {index === 0 && <span className={styles.imageGridPrimary}>Primary</span>}
    </div>
  );
};

// ── Schema ────────────────────────────────────────────────────

const variantSchema = z.object({
  label: z.string().min(1, "Label required"),
  priceDisplay: z.number().min(0, "Price must be 0 or more"), // dollars for UX, cents sent to API
  inventory: z.number().int().min(0).optional(),
  sku: z.string().optional(),
  isAvailable: z.boolean().default(true),
});

const schema = z.object({
  name: z.string().min(1, "Name required"),
  description: z.string().optional(),
  fulfillmentType: z.enum(["SELF", "PRINTIFY", "DIGITAL"]),
  status: z.enum(["DRAFT", "ACTIVE", "INACTIVE", "ARCHIVED"]).optional(),
  pickupAvailable: z.boolean().default(false),
  shippingRate: z.number().min(0).optional(), // dollars for UX, cents sent to API
  basePrice: z.number().min(0, "Price must be 0 or more"), // dollars for UX
  category: z.string().optional(),
  variants: z.array(variantSchema).min(1, "Add at least one variant"),
});

export type ProductFormData = z.infer<typeof schema>;

// ── Props ─────────────────────────────────────────────────────

interface ProductFormProps {
  tenantId: string;
  product?: Product;           // undefined = create mode
  prefill?: Partial<Product>;  // pre-populate create form (duplicate)
  onSave: (product: Product) => void;
  onCancel: () => void;
}

// ── Component ─────────────────────────────────────────────────

export const ProductForm = ({
  tenantId,
  product,
  prefill,
  onSave,
  onCancel,
}: ProductFormProps): React.ReactElement => {
  const isEdit = !!product;
  const source = product ?? prefill;
  const { createProduct, loading: creating } = useCreateProduct();
  const { updateProduct, loading: updating } = useUpdateProduct();
  const [serverError, setServerError] = useState<string | null>(null);
  const [productImages, setProductImages] = useState<(File | string)[]>(
    source?.images ?? [],
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddImages = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setProductImages((prev) => [...prev, ...files].slice(0, 8));
    e.target.value = "";
  }, []);

  const handleRemoveImage = useCallback((index: number) => {
    setProductImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const imageSensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleImageDragEnd = useCallback((event: DragEndEvent): void => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setProductImages((prev) => {
      const oldIndex = parseInt(String(active.id).replace('img-', ''), 10);
      const newIndex = parseInt(String(over.id).replace('img-', ''), 10);
      return arrayMove(prev, oldIndex, newIndex);
    });
  }, []);

  const stripHtml = (html: string): string =>
    html.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();

  const methods = useForm<ProductFormData>({
    resolver: zodResolver(schema),
    defaultValues: source
      ? {
          name: source.name ?? "",
          description: source.description ? stripHtml(source.description) : "",
          fulfillmentType: source.fulfillmentType ?? "SELF",
          status: source.status,
          pickupAvailable: source.pickupAvailable ?? false,
          shippingRate: source.shippingRate ? source.shippingRate / 100 : undefined,
          basePrice: source.basePrice ? source.basePrice / 100 : 0,
          category: source.category ?? "",
          variants: (source.variants ?? []).map((v) => ({
            label: v.label,
            priceDisplay: v.price / 100,
            inventory: v.inventory,
            sku: v.sku ?? "",
            isAvailable: v.isAvailable !== false,
          })),
        }
      : {
          name: "",
          description: "",
          fulfillmentType: "SELF" as ProductFulfillmentType,
          shippingRate: undefined,
          basePrice: 0,
          category: "",
          variants: [{ label: "", priceDisplay: 0, inventory: undefined, sku: "", isAvailable: true }],
        },
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = methods;

  const watchedFulfillmentType = watch("fulfillmentType");

  const onSubmit = async (data: ProductFormData): Promise<void> => {
    setServerError(null);
    // Convert display dollars → cents for API
    const input = {
      tenantId,
      name: data.name,
      description: data.description || undefined,
      fulfillmentType: data.fulfillmentType,
      status: isEdit ? data.status : "DRAFT",
      pickupAvailable: data.fulfillmentType === "SELF" ? data.pickupAvailable : false,
      shippingRate: data.fulfillmentType === "SELF" && data.shippingRate != null
        ? Math.round(data.shippingRate * 100)
        : undefined,
      basePrice: Math.round(data.basePrice * 100),
      category: data.category || undefined,
      images: [],
      variants: data.variants.map((v, i) => ({
        id: isEdit ? (product!.variants[i]?.id ?? crypto.randomUUID()) : crypto.randomUUID(),
        label: v.label,
        price: Math.round(v.priceDisplay * 100),
        inventory: v.inventory,
        sku: v.sku || undefined,
        isAvailable: v.isAvailable,
      })),
    };

    try {
      const productId = product?._id ?? crypto.randomUUID();
      const images: string[] = await Promise.all(
        productImages.map(async (img, i) => {
          if (img instanceof File) {
            const uploadPath = `products/${productId}/${i}`;
            const uploaded = await uploadImageByPath(img, uploadPath);
            return uploaded?.data?.image ?? uploaded?.data?.file_url ?? uploaded?.image ?? uploaded?.file_url ?? "";
          }
          return img;
        }),
      ).then((urls) => urls.filter(Boolean));

      // eslint-disable-next-line no-unused-vars
      const { tenantId: _t, status: _s, ...updateFields } = input;
      const saved = isEdit
        ? await updateProduct(product!._id, { ...updateFields, images })
        : await createProduct({ ...input, images });
      onSave(saved);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Save failed");
    }
  };

  const loading = creating || updating;

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
        <h2 className={styles.form__title}>
          {isEdit ? "Edit Product" : "New Product"}
        </h2>

        <div className={styles.field}>
          <label className={styles.label}>Product Name</label>
          <input
            type="text"
            className={`${styles.input}${errors.name ? ` ${styles["input--error"]}` : ""}`}
            {...register("name")}
          />
          {errors.name && <span className={styles.fieldError}>{errors.name.message}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Description</label>
          <textarea
            rows={4}
            className={styles.textarea}
            style={{ maxHeight: '10rem', overflowY: 'auto', resize: 'vertical' }}
            {...register("description")}
          />
        </div>

        <div className={styles["field--row"]}>
          <div className={styles.field}>
            <label className={styles.label}>Fulfillment Type</label>
            <select className={styles.select} {...register("fulfillmentType")}>
              <option value="SELF">Self-fulfilled (ship yourself)</option>
              <option value="DIGITAL">Digital download</option>
              <option value="PRINTIFY">Print-on-demand (Printify)</option>
            </select>
            {watchedFulfillmentType === "SELF" && (
              <>
                <label className={styles.checkboxLabel}>
                  <input type="checkbox" {...register("pickupAvailable")} />
                  Allow event pickup (buyer can choose pickup or shipping at checkout)
                </label>
                <label className={styles.label} style={{ marginTop: '0.5rem' }}>
                  Shipping Rate ($) <span style={{ fontWeight: 400, color: 'var(--foreground-light)', fontSize: '0.8rem' }}>(flat rate per order)</span>
                </label>
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  placeholder="0.00"
                  className={styles.input}
                  style={{ maxWidth: 120 }}
                  {...register("shippingRate", { valueAsNumber: true })}
                />
              </>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Base Price ($)</label>
            <input
              type="number"
              min={0}
              step={0.01}
              placeholder="0.00"
              className={`${styles.input}${errors.basePrice ? ` ${styles["input--error"]}` : ""}`}
              {...register("basePrice", { valueAsNumber: true })}
            />
            {errors.basePrice && (
              <span className={styles.fieldError}>{errors.basePrice.message}</span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Category</label>
            <input
              type="text"
              placeholder="e.g. Apparel"
              className={styles.input}
              {...register("category")}
            />
          </div>

          {/* Status is managed via Publish / Deactivate / Reactivate in the product list.
              Re-enable this select once backend adds status to UpdateProductInput. */}
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Product Images <span style={{ fontWeight: 400, color: 'var(--foreground-light)', fontSize: '0.8rem' }}>(up to 8 · first is primary)</span></label>
          <DndContext sensors={imageSensors} collisionDetection={closestCenter} onDragEnd={handleImageDragEnd}>
            <SortableContext items={productImages.map((_, i) => `img-${i}`)} strategy={rectSortingStrategy}>
              <div className={styles.imageGrid}>
                {productImages.map((img, i) => (
                  <SortableImageThumb
                    key={`img-${i}`}
                    id={`img-${i}`}
                    img={img}
                    index={i}
                    onRemove={() => handleRemoveImage(i)}
                  />
                ))}
                {productImages.length < 8 && (
                  <button
                    type="button"
                    className={styles.imageGridAdd}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <span>+</span>
                    <span>Add Image</span>
                  </button>
                )}
              </div>
            </SortableContext>
          </DndContext>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            style={{ display: 'none' }}
            onChange={handleAddImages}
          />
        </div>

        <ProductVariants />

        {errors.variants?.root && (
          <span className={styles.fieldError}>{errors.variants.root.message}</span>
        )}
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
            {loading ? "Saving..." : isEdit ? "Save Changes" : "Create Product"}
          </button>
        </div>
      </form>
    </FormProvider>
  );
};
