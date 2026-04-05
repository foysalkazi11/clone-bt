"use client";
import React, { useState } from "react";
import { useConnectPrintify, useGetPrintifyShops } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import styles from "../../shop.module.scss";

interface PrintifyConnectProps {
  params: Params;
  onConnected?: () => void;  // parent can switch to Import tab after connect
}

export const PrintifyConnect = ({ params: _params, onConnected }: PrintifyConnectProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const { connectPrintify, loading: connecting } = useConnectPrintify();
  const { shops, loading: loadingShops, refetch: refetchShops } = useGetPrintifyShops(tenantId);

  const [apiKey, setApiKey] = useState("");
  const [shopId, setShopId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [connectedShopName, setConnectedShopName] = useState<string | null>(null);

  const isConnected = shops.length > 0;

  const handleConnect = async (): Promise<void> => {
    if (!apiKey.trim() || !shopId.trim()) return;
    setError(null);
    try {
      const result = await connectPrintify(tenantId, apiKey.trim(), shopId.trim());
      setConnectedShopName(result.shopName ?? null);
      setApiKey("");
      setShopId("");
      refetchShops();
      onConnected?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection failed");
    }
  };

  return (
    <div className={styles.panel}>
      <h3 className={styles.form__title}>Printify — Print on Demand</h3>

      {/* Connected shops */}
      {loadingShops ? (
        <div className={styles.loading}>Checking connection…</div>
      ) : isConnected ? (
        <div className={styles.field} style={{ marginBottom: "1.5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1rem",
              background: "color-mix(in srgb, var(--color-primary) 8%, transparent)",
              border: "1px solid var(--color-primary)",
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
              color: "var(--foreground-dark)",
            }}
          >
            <span style={{ color: "var(--color-primary)", fontWeight: 700 }}>✓</span>
            Connected to Printify
          </div>
          <label className={styles.label} style={{ marginTop: "1rem" }}>
            Linked Shops
          </label>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Shop Name</th>
                <th>Shop ID</th>
              </tr>
            </thead>
            <tbody>
              {shops.map((shop) => (
                <tr key={shop.id}>
                  <td>{shop.title}</td>
                  <td style={{ fontFamily: "monospace", fontSize: "0.8rem" }}>{shop.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={styles.fieldHint} style={{ marginTop: "0.75rem" }}>
            To switch shops, enter a new API key and shop ID below.
          </p>
        </div>
      ) : null}

      {/* Success flash */}
      {connectedShopName && (
        <div className={styles.loading} style={{ color: "var(--color-primary)" }}>
          ✓ Connected to &quot;{connectedShopName}&quot;. You can now import products.
        </div>
      )}

      {/* Connect form */}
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

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.form__actions}>
        <button
          type="button"
          className={styles.btnPrimary}
          onClick={handleConnect}
          disabled={connecting || !apiKey.trim() || !shopId.trim()}
        >
          {connecting ? "Connecting…" : isConnected ? "Reconnect" : "Connect Printify"}
        </button>
      </div>
    </div>
  );
};
