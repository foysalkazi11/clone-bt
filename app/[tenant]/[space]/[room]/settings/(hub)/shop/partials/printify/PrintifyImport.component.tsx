"use client";
import React, { useState } from "react";
import {
  useGetPrintifyShops,
  useGetPrintifyCatalog,
  useImportPrintifyProducts,
  type PrintifyCatalogProduct,
} from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import styles from "../../shop.module.scss";

interface PrintifyImportProps {
  params: Params;
}

export const PrintifyImport = ({ params: _params }: PrintifyImportProps): React.ReactElement => {
  const { id: tenantId, slug: tenantSlug } = useTenant();
  const { shops, loading: loadingShops } = useGetPrintifyShops(tenantSlug);

  const [selectedShopId, setSelectedShopId] = useState<string>("");
  const activeShopId = selectedShopId || shops[0]?.id || "";

  const { products: catalog, loading: loadingCatalog, error: catalogError } =
    useGetPrintifyCatalog(tenantSlug, activeShopId);

  const { importProducts, loading: importing } = useImportPrintifyProducts();

  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [importResult, setImportResult] = useState<{ count: number } | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const toggleSelect = (id: string): void => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleImport = async (): Promise<void> => {
    if (selected.size === 0) return;
    setImportError(null);
    setImportResult(null);
    try {
      const imported = await importProducts(tenantSlug, [...selected]);
      setImportResult({ count: imported.length });
      setSelected(new Set());
    } catch (err) {
      setImportError(err instanceof Error ? err.message : "Import failed");
    }
  };

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

  // Not connected
  if (!loadingShops && shops.length === 0) {
    return (
      <div className={styles.panel}>
        <div className={styles.empty}>
          Connect your Printify account first using the <strong>Connect</strong> tab.
        </div>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.panel__toolbar}>
        {/* Shop selector */}
        {shops.length > 1 && (
          <select
            className={styles.filterSelect}
            value={activeShopId}
            onChange={(e) => { setSelectedShopId(e.target.value); setSelected(new Set()); }}
            aria-label="Select Printify shop"
          >
            {shops.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        )}

        {selected.size > 0 && (
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={handleImport}
            disabled={importing}
            style={{ marginLeft: "auto" }}
          >
            {importing ? "Importing…" : `Import ${selected.size} product${selected.size !== 1 ? "s" : ""}`}
          </button>
        )}
      </div>

      {importResult && (
        <div className={styles.loading} style={{ color: "var(--color-primary)" }}>
          ✓ {importResult.count} product{importResult.count !== 1 ? "s" : ""} imported to hub catalog as DRAFT.
          Publish them from the Products tab when ready.
        </div>
      )}
      {importError && <div className={styles.error}>{importError}</div>}
      {catalogError && <div className={styles.error}>{catalogError}</div>}

      {loadingShops || loadingCatalog ? (
        <div className={styles.loading}>Loading Printify catalog…</div>
      ) : catalog.length === 0 ? (
        <div className={styles.empty}>No products found in this Printify shop.</div>
      ) : (
        <div className={styles.panel__toolbar} style={{ flexDirection: "column", alignItems: "stretch", gap: "0.5rem" }}>
          <p style={{ fontSize: "0.8rem", color: "var(--foreground-light)", margin: 0 }}>
            Select products to import. They&apos;ll be added to your hub catalog as DRAFT with
            fulfillment type PRINTIFY. Publish when ready.
          </p>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: 40 }}></th>
                <th>Product</th>
                <th>Variants</th>
                <th>Base Price</th>
              </tr>
            </thead>
            <tbody>
              {catalog.map((product: PrintifyCatalogProduct) => {
                const isSelected = selected.has(product.id);
                const availableVariants = product.variants.filter((v) => v.isAvailable);
                const minPrice = availableVariants.length > 0
                  ? Math.min(...availableVariants.map((v) => v.price))
                  : 0;
                return (
                  <tr
                    key={product.id}
                    style={{ cursor: "pointer", background: isSelected ? "color-mix(in srgb, var(--color-primary) 6%, transparent)" : undefined }}
                    onClick={() => toggleSelect(product.id)}
                  >
                    <td>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(product.id)}
                        onClick={(e) => e.stopPropagation()}
                        style={{ accentColor: "var(--color-primary)", width: "1rem", height: "1rem" }}
                      />
                    </td>
                    <td className={styles.table__name}>
                      {product.images?.[0] && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={product.images[0]}
                          alt=""
                          className={styles.table__thumb}
                        />
                      )}
                      {product.title}
                    </td>
                    <td>{availableVariants.length}</td>
                    <td>{minPrice > 0 ? `from ${formatPrice(minPrice)}` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
