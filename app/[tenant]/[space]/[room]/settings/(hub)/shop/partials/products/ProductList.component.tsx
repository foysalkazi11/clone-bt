"use client";
import React, { useState, useRef, useEffect, useCallback } from "react";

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
import { useHubProducts, useArchiveProduct, useUpdateProduct, useDeleteProduct } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import { ProductForm } from "./ProductForm.component";
import type { Product, ProductStatus } from "types/product.types";
import styles from "../../shop.module.scss";

interface ProductListProps {
  params: Params;
}

const STATUS_LABELS: Record<ProductStatus, string> = {
  ACTIVE: "Active",
  DRAFT: "Draft",
  INACTIVE: "Inactive",
  ARCHIVED: "Archived",
};

const STATUS_FILTER_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "", label: "All" },
  { value: "DRAFT", label: "Draft" },
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "ARCHIVED", label: "Archived" },
];

const isSoldOut = (product: Product): boolean =>
  // PRINTIFY is print-on-demand — inventory is managed by Printify, never sold out
  product.fulfillmentType === 'PRINTIFY'
    ? false
    : product.variants.length > 0 &&
      product.variants.every((v) => !v.isAvailable || (v.inventory !== undefined && v.inventory <= 0));

// ── Kebab menu ────────────────────────────────────────────────────────────────
interface KebabMenuProps {
  product: Product;
  onArchive: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onCopyLink: () => void;
  archiving: boolean;
  deleting: boolean;
  copied: boolean;
}

const KebabMenu = ({ product, onArchive, onDelete, onDuplicate, onCopyLink, archiving, deleting, copied }: KebabMenuProps): React.ReactElement => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent): void => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const handle = (fn: () => void): void => {
    setOpen(false);
    fn();
  };

  return (
    <div className={styles.kebab} ref={ref}>
      <button
        type="button"
        className={styles.kebab__trigger}
        aria-label="More actions"
        onClick={() => setOpen((o) => !o)}
      >
        ⋮
      </button>

      {open && (
        <div className={styles.kebab__menu} role="menu">
          <button
            type="button"
            className={styles.kebab__item}
            role="menuitem"
            onClick={() => handle(onCopyLink)}
          >
            {copied ? "Copied!" : "Copy Link"}
          </button>

          <button
            type="button"
            className={styles.kebab__item}
            role="menuitem"
            onClick={() => handle(onDuplicate)}
          >
            Duplicate
          </button>

          <div className={styles.kebab__divider} />

          {product.status !== "ARCHIVED" && (
            <button
              type="button"
              className={styles.kebab__item}
              role="menuitem"
              onClick={() => handle(onArchive)}
              disabled={archiving}
            >
              Archive
            </button>
          )}

          {(product.status === "DRAFT" || product.status === "INACTIVE") && (
            <button
              type="button"
              className={`${styles.kebab__item} ${styles["kebab__item--danger"]}`}
              role="menuitem"
              onClick={() => handle(onDelete)}
              disabled={deleting}
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// ── ProductList ───────────────────────────────────────────────────────────────
export const ProductList = ({ params }: ProductListProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const [statusFilter, setStatusFilter] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [duplicateSource, setDuplicateSource] = useState<Product | null>(null);
  const [copiedProductId, setCopiedProductId] = useState<string | null>(null);

  const { products, loading, error, refetch } = useHubProducts(
    tenantId,
    statusFilter || undefined,
  );
  const { archiveProduct, loading: archiving } = useArchiveProduct();
  const { updateProduct, loading: updatingStatus } = useUpdateProduct();
  const { deleteProduct, loading: deleting } = useDeleteProduct();

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  const handleArchive = useCallback(async (productId: string): Promise<void> => {
    if (!window.confirm("Archive this product? It will no longer appear in any space shop.")) return;
    await archiveProduct(productId);
    refetch();
  }, [archiveProduct, refetch]);

  const handleDelete = useCallback(async (product: Product): Promise<void> => {
    if (!window.confirm(`Permanently delete "${product.name}"? This cannot be undone.`)) return;
    await deleteProduct(product._id);
    refetch();
  }, [deleteProduct, refetch]);

  const handleDuplicate = useCallback((product: Product): void => {
    setDuplicateSource(product);
    setCreating(true);
  }, []);

  const handleCopyLink = useCallback((productId: string): void => {
    const url = `${window.location.origin}/${params.tenant}/shop/product/${productId}`;
    void navigator.clipboard.writeText(url).then(() => {
      setCopiedProductId(productId);
      setTimeout(() => setCopiedProductId(null), 2000);
    });
  }, [params.tenant]);

  const handleSetStatus = async (productId: string, status: "ACTIVE" | "INACTIVE"): Promise<void> => {
    await updateProduct(productId, { status });
    refetch();
  };

  const handleSave = (): void => {
    setEditingProduct(null);
    setCreating(false);
    setDuplicateSource(null);
    refetch();
  };

  if (creating || editingProduct) {
    // duplicateSource pre-fills the form but creates a new product (no _id)
    const formProduct = editingProduct ?? (duplicateSource ? { ...duplicateSource, _id: "", name: `${duplicateSource.name} (Copy)` } : undefined);
    return (
      <ProductForm
        tenantId={tenantId}
        product={formProduct?._id ? formProduct : undefined}
        prefill={formProduct?._id ? undefined : formProduct}
        onSave={handleSave}
        onCancel={() => {
          setCreating(false);
          setEditingProduct(null);
          setDuplicateSource(null);
        }}
      />
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.panel__toolbar}>
        <select
          className={styles.filterSelect}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
        >
          {STATUS_FILTER_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={styles.btnPrimary}
          onClick={() => setCreating(true)}
        >
          + New Product
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading products…</div>
      ) : products.length === 0 ? (
        <div className={styles.empty}>
          No products yet.{" "}
          <button
            type="button"
            className={styles.linkBtn}
            onClick={() => setCreating(true)}
          >
            Create your first product
          </button>
        </div>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Fulfillment</th>
              <th>Base Price</th>
              <th>Variants</th>
              <th>Status</th>
              <th>Spaces</th>
              <th>Campaigns</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td className={styles.table__name}>
                  {product.images?.[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.images[0]}
                      alt=""
                      className={styles.table__thumb}
                    />
                  )}
                  {product.name}
                </td>
                <td>
                  <span className={styles.badge}>{product.fulfillmentType}</span>
                </td>
                <td>{formatPrice(product.basePrice)}</td>
                <td>{product.variants.length}</td>
                <td>
                  <span
                    className={`${styles.statusBadge} ${styles[`statusBadge--${product.status.toLowerCase()}`]}`}
                  >
                    {STATUS_LABELS[product.status as ProductStatus] ?? product.status}
                  </span>
                  {product.status === "ACTIVE" && isSoldOut(product) && (
                    <span className={`${styles.statusBadge} ${styles["statusBadge--sold-out"]}`} style={{ marginLeft: 4 }}>
                      Sold Out
                    </span>
                  )}
                </td>
                <td>{product.assignedSpaces.length}</td>
                <td>{product.campaignCount ?? 0}</td>
                <td className={styles.table__actions}>
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={() => setEditingProduct(product)}
                  >
                    Edit
                  </button>
                  {product.status === "DRAFT" && (
                    <button
                      type="button"
                      className={styles.btnPrimary}
                      onClick={() => handleSetStatus(product._id, "ACTIVE")}
                      disabled={updatingStatus}
                    >
                      Publish
                    </button>
                  )}
                  {(product.status === "ACTIVE" || product.status === "INACTIVE") && (
                    <button
                      type="button"
                      className={`${styles.eyeBtn}${product.status === "ACTIVE" ? ` ${styles["eyeBtn--on"]}` : ""}`}
                      onClick={() => handleSetStatus(product._id, product.status === "ACTIVE" ? "INACTIVE" : "ACTIVE")}
                      disabled={updatingStatus}
                      aria-label={product.status === "ACTIVE" ? `Hide ${product.name} from shops` : `Show ${product.name} in shops`}
                      title={product.status === "ACTIVE" ? "Visible — click to hide" : "Hidden — click to show"}
                    >
                      <EyeIcon open={product.status === "ACTIVE"} />
                    </button>
                  )}
                  <KebabMenu
                    product={product}
                    onArchive={() => handleArchive(product._id)}
                    onDelete={() => handleDelete(product)}
                    onDuplicate={() => handleDuplicate(product)}
                    onCopyLink={() => handleCopyLink(product._id)}
                    archiving={archiving}
                    deleting={deleting}
                    copied={copiedProductId === product._id}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
