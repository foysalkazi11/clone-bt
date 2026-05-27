"use client";

import React, { useState } from "react";
import { useHubCampaigns, useSpaceProducts } from "hooks/api/useShop";
import { ProductCard } from "partials/pages/shop/partials/ProductCard.component";
import { CartDrawer } from "partials/pages/shop/partials/CartDrawer.component";
import BigTopaCheckout from "partials/organism/BigTopaCheckout/BigTopaCheckout.component";
import { useCart } from "hooks/api/useCart";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/pro-solid-svg-icons";
import type { ShopCampaign, Product } from "types/product.types";
import styles from "partials/pages/shop/shop.module.scss";

interface EventShopProps {
  spaceId: string;
  shopCampaignIds: string[];
  shopSubtitle?: string;
  tenantId?: string;
  /** Pre-fetched server-side via API_KEY — skips client GraphQL queries when provided */
  campaigns?: ShopCampaign[];
  /** Pre-fetched server-side via API_KEY — skips client GraphQL queries when provided */
  products?: Product[];
}

const EventShop = ({
  spaceId,
  shopCampaignIds,
  shopSubtitle,
  tenantId,
  campaigns: prefetchedCampaigns,
  products: prefetchedProducts,
}: EventShopProps): React.ReactElement => {
  // Only fetch client-side when backend hasn't pre-fetched (auth gap fallback for authenticated users).
  // Use hub campaigns (tenantId) to match the admin form selector — includes hub-wide campaigns (spaceId=null).
  // !![] = true in JS — skip only when prefetchedProducts is actually populated.
  const skip = !!prefetchedCampaigns && (prefetchedProducts?.length ?? 0) > 0;
  const { campaigns: fetchedCampaigns, loading: loadingCampaigns } = useHubCampaigns(skip ? "" : (tenantId ?? ""));
  const { products: fetchedProducts, loading: loadingProducts } = useSpaceProducts(skip ? "" : spaceId);

  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const allCampaigns = prefetchedCampaigns ?? fetchedCampaigns;
  const allProducts = prefetchedProducts ?? fetchedProducts;
  const loading = skip ? false : loadingCampaigns || loadingProducts;

  // When shopCampaignIds are explicitly provided, admin intent is the gate — no secondary isActive check.
  // publishCampaign sets isPublished (not isActive), so isActive is unreliable as a filter here.
  const campaigns: ShopCampaign[] = shopCampaignIds.length > 0
    ? allCampaigns.filter((c) => shopCampaignIds.includes(c._id))
    : allCampaigns.filter((c) => c.isPublished !== false);

  // Collect all product IDs referenced by selected campaigns
  const campaignProductIds = new Set(campaigns.flatMap((c) => c.productIds));

  // Filter to active products — case-insensitive status to handle MongoDB serialization.
  const products = allProducts.filter(
    (p) => (p.status ?? "").toUpperCase() === "ACTIVE" && campaignProductIds.has(p._id),
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ fontSize: "1.875rem", fontWeight: 700, margin: "0 0 0.375rem" }}>
            Swag Shop
          </h2>
          <p style={{ color: "var(--text-secondary, #6b7280)", margin: 0 }}>
            {shopSubtitle || "Shop products from this event."}
          </p>
        </div>
        <button
          type="button"
          className={styles.cartBtn}
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${itemCount} item${itemCount !== 1 ? "s" : ""}`}
        >
          <FontAwesomeIcon icon={faCartShopping} />
          {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
        </button>
      </div>

      {loading ? (
        <p style={{ color: "var(--text-secondary, #6b7280)" }}>Loading products…</p>
      ) : products.length === 0 ? (
        <p style={{ color: "var(--text-secondary, #6b7280)" }}>No products available yet.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product._id} product={product} campaigns={campaigns} />
          ))}
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <BigTopaCheckout
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        onSuccess={(orderId) => {
          setCheckoutOpen(false);
          void orderId;
        }}
      />
    </div>
  );
};

export default EventShop;
