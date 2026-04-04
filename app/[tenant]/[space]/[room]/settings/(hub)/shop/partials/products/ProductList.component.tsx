"use client";
import React, { useState } from "react";
import { useHubProducts, useArchiveProduct, useUpdateProduct } from "hooks/api/useShop";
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
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "DRAFT", label: "Draft" },
  { value: "ARCHIVED", label: "Archived" },
];

const isSoldOut = (product: Product): boolean =>
  product.variants.length > 0 &&
  product.variants.every((v) => !v.isAvailable || (v.inventory !== undefined && v.inventory <= 0));

export const ProductList = ({ params }: ProductListProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const [statusFilter, setStatusFilter] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);

  const { products, loading, error, refetch } = useHubProducts(
    tenantId,
    statusFilter || undefined,
  );
  const { archiveProduct, loading: archiving } = useArchiveProduct();
  const { updateProduct, loading: updatingStatus } = useUpdateProduct();

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  const handleArchive = async (productId: string): Promise<void> => {
    if (!window.confirm("Archive this product? It will no longer appear in any space shop.")) return;
    await archiveProduct(productId);
    refetch();
  };

  const handleSetStatus = async (productId: string, status: "ACTIVE" | "INACTIVE"): Promise<void> => {
    await updateProduct(productId, { status });
    refetch();
  };

  const handleSave = (): void => {
    setEditingProduct(null);
    setCreating(false);
    refetch();
  };

  if (creating || editingProduct) {
    return (
      <ProductForm
        tenantId={tenantId}
        product={editingProduct ?? undefined}
        onSave={handleSave}
        onCancel={() => {
          setCreating(false);
          setEditingProduct(null);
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
              <th>Assigned Spaces</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td className={styles.table__name}>{product.name}</td>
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
                <td>{product.assignedSpaces.length} space{product.assignedSpaces.length !== 1 ? "s" : ""}</td>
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
                  {product.status === "ACTIVE" && (
                    <button
                      type="button"
                      className={styles.actionBtn}
                      onClick={() => handleSetStatus(product._id, "INACTIVE")}
                      disabled={updatingStatus}
                    >
                      Deactivate
                    </button>
                  )}
                  {product.status === "INACTIVE" && (
                    <button
                      type="button"
                      className={styles.actionBtn}
                      onClick={() => handleSetStatus(product._id, "ACTIVE")}
                      disabled={updatingStatus}
                    >
                      Reactivate
                    </button>
                  )}
                  {product.status !== "ARCHIVED" && (
                    <button
                      type="button"
                      className={`${styles.actionBtn} ${styles["actionBtn--danger"]}`}
                      onClick={() => handleArchive(product._id)}
                      disabled={archiving}
                    >
                      Archive
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
