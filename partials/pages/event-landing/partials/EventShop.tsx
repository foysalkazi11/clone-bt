"use client";

import React from "react";
import { useSpaceCampaigns, useSpaceProducts } from "hooks/api/useShop";
import { ProductCard } from "partials/pages/shop/partials/ProductCard.component";
import type { ShopCampaign } from "types/product.types";

interface EventShopProps {
  spaceId: string;
  shopCampaignIds: string[];
  shopSubtitle?: string;
  tenantId?: string;
}

const EventShop = ({ spaceId, shopCampaignIds, shopSubtitle }: EventShopProps): React.ReactElement => {
  const { campaigns: allCampaigns, loading: loadingCampaigns } = useSpaceCampaigns(spaceId);
  const { products: allProducts, loading: loadingProducts } = useSpaceProducts(spaceId);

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
      <h2 style={{ fontSize: "1.875rem", fontWeight: 700, marginBottom: "0.5rem" }}>
        Swag Shop
      </h2>
      <p style={{ color: "var(--text-secondary, #6b7280)", marginBottom: "2rem" }}>
        {shopSubtitle || "Shop products from this event."}
      </p>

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
    </div>
  );
};

export default EventShop;
