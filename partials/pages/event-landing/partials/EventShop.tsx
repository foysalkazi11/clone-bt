"use client";

import React, { useState } from "react";
import { useSpaceCampaigns, useSpaceProducts } from "hooks/api/useShop";
import { ProductCard } from "partials/pages/shop/partials/ProductCard.component";
import { CartDrawer } from "partials/pages/shop/partials/CartDrawer.component";
import BigTopaCheckout from "partials/organism/BigTopaCheckout/BigTopaCheckout.component";
import { useCart } from "hooks/api/useCart";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/pro-solid-svg-icons";
import type { ShopCampaign } from "types/product.types";
import styles from "partials/pages/shop/shop.module.scss";

interface EventShopProps {
  spaceId: string;
  shopCampaignIds: string[];
  shopSubtitle?: string;
  tenantId?: string;
}

const EventShop = ({ spaceId, shopCampaignIds, shopSubtitle }: EventShopProps): React.ReactElement => {
  const { campaigns: allCampaigns, loading: loadingCampaigns } = useSpaceCampaigns(spaceId);
  const { products: allProducts, loading: loadingProducts } = useSpaceProducts(spaceId);
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Filter to only the campaigns selected for this event
  const campaigns: ShopCampaign[] = allCampaigns.filter((c) =>
    shopCampaignIds.includes(c._id) && c.isActive,
  );

  // Collect all product IDs referenced by selected campaigns
  const campaignProductIds = new Set(campaigns.flatMap((c) => c.productIds));

  // Filter to active products that appear in at least one selected campaign
  const products = allProducts.filter(
    (p) => p.status === "ACTIVE" && campaignProductIds.has(p._id),
  );

  const loading = loadingCampaigns || loadingProducts;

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
