"use client";
import React, { useState } from "react";
import {
  useConnectPrintify,
  useGetPrintifyShops,
  useGetPrintifyCatalog,
  useImportPrintifyProducts,
  useHubProducts,
  type PrintifyCatalogProduct,
} from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import styles from "../../shop.module.scss";

interface PrintifyPanelProps {
  params: Params;
}

export const PrintifyPanel = ({ params: _params }: PrintifyPanelProps): React.ReactElement => {
  const { id: tenantId, slug: tenantSlug } = useTenant();
  const { connectPrintify, loading: connecting } = useConnectPrintify();
  const { shops, loading: loadingShops, refetch: refetchShops } = useGetPrintifyShops(tenantSlug);

  // Connect form state
  const [apiKey, setApiKey] = useState("");
  const [shopId, setShopId] = useState("");
  const [connectError, setConnectError] = useState<string | null>(null);
  const [showReconnect, setShowReconnect] = useState(false);

  const isConnected = !loadingShops && shops.length > 0;
  const activeShop = shops[0];

  // Track which Printify products are already in the hub catalog (prevent duplicate imports)
  const { products: hubProducts } = useHubProducts(tenantId);
  const importedPrintifyIds = new Set(
    hubProducts.flatMap((p) => (p.printifyProductId ? [p.printifyProductId] : [])),
  );

  const handleConnect = async (): Promise<void> => {
    if (!apiKey.trim() || !shopId.trim()) return;
    setConnectError(null);
    try {
      await connectPrintify(tenantSlug, apiKey.trim(), shopId.trim());
      setApiKey("");
      setShopId("");
      setShowReconnect(false);
      refetchShops();
    } catch (err) {
      setConnectError(err instanceof Error ? err.message : "Connection failed");
    }
  };

  // Catalog / import state
  const [selectedShopId, setSelectedShopId] = useState<string>("");
  const activeShopId = selectedShopId || activeShop?.id || "";

  const { products: catalog, loading: loadingCatalog, error: catalogError } =
    useGetPrintifyCatalog(tenantSlug, isConnected ? activeShopId : "");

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

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loadingShops) {
    return (
      <div className={styles.panel}>
        <div className={styles.loading}>Checking Printify connection…</div>
      </div>
    );
  }

  // ── Not connected ─────────────────────────────────────────────────────────
  if (!isConnected) {
    return (
      <div className={styles.panel}>
        <h3 className={styles.form__title}>Connect Printify — Print on Demand</h3>
        <p style={{ fontSize: "0.875rem", color: "var(--foreground-light)", marginBottom: "1.5rem" }}>
          Link your Printify account to import products into your hub catalog. Imported products
          are added as DRAFT and can be published when ready.
        </p>

        <div className={styles.field}>
          <label className={styles.label}>Printify API Key</label>
          <input
            type="password"
            className={styles.input}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Paste your Printify API key"
            autoComplete="off"
          />
          <span className={styles.fieldHint}>
            Printify → My account → Connections → API access token.
          </span>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Shop ID</label>
          <input
            type="text"
            className={styles.input}
            value={shopId}
            onChange={(e) => setShopId(e.target.value)}
            placeholder="e.g. 12345678"
          />
          <span className={styles.fieldHint}>
            Visible in your Printify shop URL: printify.com/app/shop/<strong>SHOP_ID</strong>/…
          </span>
        </div>

        {connectError && <div className={styles.error}>{connectError}</div>}

        <div className={styles.form__actions}>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={handleConnect}
            disabled={connecting || !apiKey.trim() || !shopId.trim()}
          >
            {connecting ? "Connecting…" : "Connect Printify"}
          </button>
        </div>
      </div>
    );
  }

  // ── Connected ─────────────────────────────────────────────────────────────
  return (
    <div className={styles.panel}>
      {/* Status bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.625rem 1rem",
          background: "color-mix(in srgb, var(--color-primary) 8%, transparent)",
          border: "1px solid var(--color-primary)",
          borderRadius: "0.5rem",
          fontSize: "0.875rem",
          marginBottom: "1.25rem",
        }}
      >
        <span>
          <span style={{ color: "var(--color-primary)", fontWeight: 700, marginRight: "0.4rem" }}>✓</span>
          Connected to Printify
          {shops.length === 1 && (
            <span style={{ color: "var(--foreground-light)", marginLeft: "0.5rem" }}>
              — {activeShop.title}
            </span>
          )}
        </span>
        <button
          type="button"
          className={styles.actionBtn}
          style={{ marginLeft: "auto" }}
          onClick={() => setShowReconnect((s) => !s)}
        >
          {showReconnect ? "Cancel" : "Reconnect"}
        </button>
      </div>

      {/* Reconnect form (inline, collapsible) */}
      {showReconnect && (
        <div style={{ marginBottom: "1.5rem", padding: "1rem", border: "1px solid var(--border)", borderRadius: "0.5rem" }}>
          <div className={styles.field}>
            <label className={styles.label}>New Printify API Key</label>
            <input
              type="password"
              className={styles.input}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste your Printify API key"
              autoComplete="off"
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>Shop ID</label>
            <input
              type="text"
              className={styles.input}
              value={shopId}
              onChange={(e) => setShopId(e.target.value)}
              placeholder="e.g. 12345678"
            />
          </div>
          {connectError && <div className={styles.error}>{connectError}</div>}
          <div className={styles.form__actions}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={handleConnect}
              disabled={connecting || !apiKey.trim() || !shopId.trim()}
            >
              {connecting ? "Reconnecting…" : "Save New Credentials"}
            </button>
          </div>
        </div>
      )}

      {/* Multi-shop selector */}
      {shops.length > 1 && (
        <div className={styles.panel__toolbar} style={{ marginBottom: "1rem" }}>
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
        </div>
      )}

      {/* Import toolbar */}
      <div className={styles.panel__toolbar}>
        <p style={{ fontSize: "0.8rem", color: "var(--foreground-light)", margin: 0 }}>
          Select products to import as DRAFT. Publish them from the Products tab when ready.
        </p>
        {selected.size > 0 && (
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={handleImport}
            disabled={importing}
            style={{ marginLeft: "auto", flexShrink: 0 }}
          >
            {importing ? "Importing…" : `Import ${selected.size} product${selected.size !== 1 ? "s" : ""}`}
          </button>
        )}
      </div>

      {importResult && (
        <div className={styles.loading} style={{ color: "var(--color-primary)", marginTop: "0.5rem" }}>
          ✓ {importResult.count} product{importResult.count !== 1 ? "s" : ""} imported. Publish them from the Products tab.
        </div>
      )}
      {importError && <div className={styles.error}>{importError}</div>}
      {catalogError && <div className={styles.error}>{catalogError}</div>}

      {/* Catalog */}
      {loadingCatalog ? (
        <div className={styles.loading}>Loading Printify catalog…</div>
      ) : catalog.length === 0 ? (
        <div className={styles.empty}>No products found in this Printify shop.</div>
      ) : (
        <table className={styles.table} style={{ marginTop: "0.75rem" }}>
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
              const isAlreadyImported = importedPrintifyIds.has(product.printifyProductId);
              const isSelected = selected.has(product.printifyProductId);
              const minPrice = product.variants.length > 0
                ? Math.min(...product.variants.map((v) => v.price))
                : 0;
              return (
                <tr
                  key={product.printifyProductId}
                  style={{
                    cursor: "pointer",
                    background: isSelected
                      ? "color-mix(in srgb, var(--color-primary) 6%, transparent)"
                      : undefined,
                  }}
                  onClick={() => toggleSelect(product.printifyProductId)}
                >
                  <td>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(product.printifyProductId)}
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
                    {isAlreadyImported && (
                      <span className={`${styles.badge} ${styles["badge--imported"]}`} style={{ marginLeft: "0.5rem" }}>
                        Imported
                      </span>
                    )}
                  </td>
                  <td>{product.variants.length}</td>
                  <td>{minPrice > 0 ? `from ${formatPrice(minPrice)}` : "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};
