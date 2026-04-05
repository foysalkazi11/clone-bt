"use client";
import React, { useState } from "react";
import { useConnectPrintify, useGetPrintifyShops } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import styles from "../../shop.module.scss";

interface PrintifyConnectProps {
  params: Params;
}

export const PrintifyConnect = ({ params }: PrintifyConnectProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const { connectPrintify, loading: connecting } = useConnectPrintify();
  const { shops, loading: loadingShops } = useGetPrintifyShops(tenantId);
  const [apiKey, setApiKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleConnect = async (): Promise<void> => {
    if (!apiKey.trim()) return;
    setError(null);
    try {
      await connectPrintify(tenantId, apiKey.trim());
      setSuccess(true);
      setApiKey("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection failed");
    }
  };

  return (
    <div className={styles.panel}>
      <h3 className={styles.form__title}>Connect Printify</h3>

      {/* Track 3 — not yet live */}
      <div className={styles.empty} style={{ marginBottom: "1.5rem" }}>
        Print-on-demand fulfillment via Printify is coming in Track 3.
        You can connect your account now so it&apos;s ready when the feature goes live.
      </div>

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
          Find your API key in Printify → My account → Connections.
        </span>
      </div>

      {error && <div className={styles.error}>{error}</div>}
      {success && (
        <div className={styles.loading} style={{ color: "var(--color-success, #16a34a)" }}>
          Printify connected successfully.
        </div>
      )}

      <div className={styles.form__actions}>
        <button
          type="button"
          className={styles.btnPrimary}
          onClick={handleConnect}
          disabled={connecting || !apiKey.trim()}
        >
          {connecting ? "Connecting…" : "Connect Printify"}
        </button>
      </div>

      {loadingShops ? (
        <div className={styles.loading}>Loading connected shops…</div>
      ) : shops.length > 0 ? (
        <div className={styles.field} style={{ marginTop: "2rem" }}>
          <label className={styles.label}>Connected Shops</label>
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
                  <td>{shop.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
};
