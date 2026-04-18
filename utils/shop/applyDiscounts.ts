import type { Product, ShopCampaign } from 'types/product.types';

/**
 * Returns the effective price in cents for a product after applying
 * any active campaign discounts. Applies the most favorable discount.
 */
export const getEffectivePrice = (
  product: Product,
  campaigns: ShopCampaign[],
): number => {
  const activeCampaigns = campaigns.filter((c) => c.isActive);
  let bestPrice = product.basePrice;

  for (const campaign of activeCampaigns) {
    if (!campaign.productIds.includes(product._id)) continue;

    for (const discount of campaign.discounts) {
      if (discount.scope === 'product' && discount.productId !== product._id) continue;

      const discounted =
        discount.type === 'percent'
          ? Math.round(product.basePrice * (1 - discount.value / 100))
          : product.basePrice - discount.value; // value already in cents

      if (discounted < bestPrice) bestPrice = discounted;
    }
  }

  return Math.max(0, bestPrice);
};

/**
 * Returns true if this product has any active discount from these campaigns.
 */
export const hasDiscount = (product: Product, campaigns: ShopCampaign[]): boolean =>
  getEffectivePrice(product, campaigns) < product.basePrice;
