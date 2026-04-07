"use client";

import React from "react";
import { useTenant } from "context/Tenant.context";
import { useHubProducts, useHubCampaigns } from "hooks/api/useShop";
import type { ShopLinkType } from "../extensions/ShopLinkNode";

interface ShopRichLinkCardProps {
  linkType: ShopLinkType;
  entityId: string;
  /** Called when the user clicks the card CTA — opens shop in right panel */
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
    maxWidth: "22rem",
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
      <div style={cardStyle}>
        {product.images?.[0] && (
          <div style={{ height: "9rem", overflow: "hidden", flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[0]}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        )}

        <div style={{ padding: "0.75rem 1rem" }}>
          {/* Source badge */}
          <div style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--color-primary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>
            Shop
          </div>

          <div style={{ fontWeight: 700, marginBottom: "0.2rem", lineHeight: 1.3 }}>
            {product.name}
          </div>

          <div style={{ color: "var(--foreground-light, #71717a)", marginBottom: "0.625rem" }}>
            {formatPrice(product.basePrice)}
          </div>

          {onClick && (
            <button
              type="button"
              onClick={onClick}
              style={{
                padding: "0.375rem 0.875rem",
                background: "var(--color-primary)",
                color: "#fff",
                border: "none",
                borderRadius: "0.375rem",
                fontWeight: 600,
                fontSize: "0.8rem",
                cursor: "pointer",
              }}
            >
              View in Shop
            </button>
          )}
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

  // Up to 3 product previews
  const previewProducts = campaign.productIds
    .slice(0, 3)
    .map((id) => products.find((p) => p._id === id))
    .filter(Boolean) as typeof products;

  const discountLabel = campaign.discounts[0]
    ? campaign.discounts[0].type === "percent"
      ? `${campaign.discounts[0].value}% OFF`
      : `$${(campaign.discounts[0].value / 100).toFixed(0)} OFF`
    : null;

  return (
    <div style={{ ...cardStyle, position: "relative" }}>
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
      <div style={{ padding: "0.75rem 1rem" }}>
        {/* Header row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.625rem" }}>
          <div>
            <div style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--color-primary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.15rem" }}>
              Campaign
            </div>
            <div style={{ fontWeight: 700, lineHeight: 1.3 }}>{campaign.name}</div>
          </div>
          {discountLabel && (
            <span style={{
              background: "color-mix(in srgb, var(--color-primary) 12%, transparent)",
              color: "var(--color-primary)",
              fontWeight: 700,
              fontSize: "0.8rem",
              padding: "0.25rem 0.6rem",
              borderRadius: "9999px",
              flexShrink: 0,
              marginLeft: "0.5rem",
            }}>
              {discountLabel}
            </span>
          )}
        </div>

        {/* Product thumbnails */}
        {previewProducts.length > 0 && (
          <div style={{ display: "flex", gap: "0.375rem", marginBottom: "0.625rem" }}>
            {previewProducts.map((p) => (
              <div
                key={p._id}
                style={{
                  width: "3.5rem",
                  height: "3.5rem",
                  borderRadius: "0.375rem",
                  overflow: "hidden",
                  background: "var(--background-dark, #f4f4f5)",
                  flexShrink: 0,
                }}
              >
                {p.images?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem" }}>
                    🛍️
                  </div>
                )}
              </div>
            ))}
            {campaign.productIds.length > 3 && (
              <div style={{
                width: "3.5rem",
                height: "3.5rem",
                borderRadius: "0.375rem",
                background: "var(--background-dark, #f4f4f5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--foreground-light, #71717a)",
                flexShrink: 0,
              }}>
                +{campaign.productIds.length - 3}
              </div>
            )}
          </div>
        )}

        {onClick && (
          <button
            type="button"
            onClick={onClick}
            style={{
              padding: "0.375rem 0.875rem",
              background: "var(--color-primary)",
              color: "#fff",
              border: "none",
              borderRadius: "0.375rem",
              fontWeight: 600,
              fontSize: "0.8rem",
              cursor: "pointer",
            }}
          >
            Shop Now
          </button>
        )}
      </div>
    </div>
  );
};
