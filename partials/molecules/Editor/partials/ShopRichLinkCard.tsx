"use client";

import React from "react";
import { useTenant } from "context/Tenant.context";
import { useHubProducts, useHubCampaigns } from "hooks/api/useShop";
import type { ShopLinkType } from "../extensions/ShopLinkNode";

interface ShopRichLinkCardProps {
  linkType: ShopLinkType;
  entityId: string;
  /** Called when the user clicks the card — opens shop in right panel */
  onClick?: () => void;
  /** Whether the node is selected in the editor (adds focus ring) */
  selected?: boolean;
  /** Admin-only: show pin action on campaign cards */
  isAdmin?: boolean;
  /** Admin-only: pin campaign to stream banner */
  onPin?: () => Promise<void>;
}

const formatPrice = (cents: number): string =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

export const ShopRichLinkCard = ({
  linkType,
  entityId,
  onClick,
  selected,
  isAdmin,
  onPin,
}: ShopRichLinkCardProps): React.ReactElement => {
  const [pinning, setPinning] = React.useState(false);
  const [pinned, setPinned] = React.useState(false);

  const handlePin = async (e: React.MouseEvent): Promise<void> => {
    e.stopPropagation();
    if (!onPin || pinning) return;
    setPinning(true);
    await onPin();
    setPinned(true);
    setPinning(false);
  };

  const { id: tenantId } = useTenant();
  const { products, loading: loadingProducts } = useHubProducts(tenantId, "ACTIVE");
  const { campaigns, loading: loadingCampaigns } = useHubCampaigns(tenantId);
  const loading = loadingProducts || loadingCampaigns;

  const cardStyle: React.CSSProperties = {
    display: "inline-flex",
    flexDirection: "column",
    border: `1.5px solid ${selected ? "var(--color-primary)" : "var(--border, #e4e4e7)"}`,
    borderRadius: "0.75rem",
    overflow: "hidden",
    maxWidth: "28rem",
    width: "100%",
    background: "var(--background, #fff)",
    boxShadow: selected
      ? "0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent)"
      : "0 1px 3px rgba(0,0,0,0.06)",
    fontSize: "0.875rem",
    userSelect: "none" as const,
    marginTop: "0.25rem",
    marginBottom: "0.25rem",
  };

  if (loading) {
    return (
      <div style={cardStyle}>
        <div style={{ padding: "0.75rem 1rem", color: "var(--foreground-light, #71717a)" }}>
          Loading…
        </div>
      </div>
    );
  }

  // ── Product card ────────────────────────────────────────────
  if (linkType === "product") {
    const product = products.find((p) => p._id === entityId);

    if (!product) {
      return (
        <div style={cardStyle}>
          <div style={{ padding: "0.75rem 1rem", color: "var(--foreground-light, #71717a)" }}>
            Product not found
          </div>
        </div>
      );
    }

    return (
      <div style={{ ...cardStyle, cursor: onClick ? "pointer" : "default" }} onClick={onClick}>
        {product.images?.[0] && (
          <div style={{ height: "9rem", overflow: "hidden", flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[0]}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
        )}
        <div style={{ padding: "0.75rem 1rem" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--color-primary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
            Shop
          </div>
          <div style={{ fontWeight: 700, marginBottom: "0.2rem", lineHeight: 1.3 }}>
            {product.name}
          </div>
          <div style={{ color: "var(--foreground-light, #71717a)" }}>
            {formatPrice(product.basePrice)}
          </div>
        </div>
      </div>
    );
  }

  // ── Campaign card ───────────────────────────────────────────
  const campaign = campaigns.find((c) => c._id === entityId);

  if (!campaign) {
    return (
      <div style={cardStyle}>
        <div style={{ padding: "0.75rem 1rem", color: "var(--foreground-light, #71717a)" }}>
          Campaign not found
        </div>
      </div>
    );
  }

  const imageUrls = (
    campaign.stripProductImages?.length
      ? campaign.stripProductImages
      : campaign.productIds
          .slice(0, 5)
          .map((id) => products.find((p) => p._id === id)?.images?.[0])
          .filter((url): url is string => !!url)
  ).slice(0, 5);

  const itemCount = campaign.productIds.length;

  return (
    <div
      style={{ ...cardStyle, cursor: onClick ? "pointer" : "default", position: "relative" }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(); } : undefined}
    >
      {/* Admin pin button */}
      {isAdmin && onPin && (
        <button
          type="button"
          onClick={handlePin}
          disabled={pinning || pinned}
          title={pinned ? "Pinned to stream" : "Pin to stream banner"}
          style={{
            position: "absolute",
            top: "0.5rem",
            right: "0.5rem",
            zIndex: 1,
            background: pinned ? "var(--color-primary)" : "rgba(0,0,0,0.45)",
            color: "#fff",
            border: "none",
            borderRadius: "9999px",
            padding: "0.2rem 0.55rem",
            fontSize: "0.7rem",
            fontWeight: 600,
            cursor: pinned ? "default" : "pointer",
            letterSpacing: "0.03em",
          }}
        >
          {pinned ? "📌 Pinned" : pinning ? "…" : "📌 Pin"}
        </button>
      )}

      {/* Image strip */}
      <div style={{ display: "flex", height: "6.5rem", overflow: "hidden", flexShrink: 0 }}>
        {imageUrls.length > 0 ? (
          imageUrls.map((url, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                overflow: "hidden",
                borderRight: i < imageUrls.length - 1 ? "2px solid #fff" : "none",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
          ))
        ) : (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--background-dark, #f4f4f5)", color: "var(--foreground-light, #9ca3af)" }}>
            <svg width="32" height="32" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.625rem 0.875rem", gap: "0.5rem" }}>
        <span style={{ fontWeight: 700, fontSize: "0.9375rem", color: "var(--foreground, #111827)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1, minWidth: 0 }}>
          {campaign.name}
        </span>
        <span style={{ fontSize: "0.8125rem", color: "var(--foreground-light, #6b7280)", flexShrink: 0 }}>
          {itemCount} {itemCount === 1 ? "item" : "items"}
        </span>
      </div>
    </div>
  );
};
