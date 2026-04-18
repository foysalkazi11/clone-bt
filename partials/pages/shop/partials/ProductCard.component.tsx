'use client';
import React, { useState } from 'react';
import type { Product, ProductVariant, ShopCampaign } from 'types/product.types';
import { useCart } from 'hooks/api/useCart';
import { getEffectivePrice, hasDiscount } from 'utils/shop/applyDiscounts';
import styles from '../shop.module.scss';

interface ProductCardProps {
  product: Product;
  campaigns: ShopCampaign[];
}

export const ProductCard = ({ product, campaigns }: ProductCardProps): React.ReactElement => {
  const { addItem } = useCart();
  // isAvailable may be null/undefined on older product data — treat missing as available
  const availableVariants = (product.variants ?? []).filter((v) => v.isAvailable !== false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    availableVariants[0] ?? null,
  );

  const effectivePrice = getEffectivePrice(product, campaigns);
  const discounted = hasDiscount(product, campaigns);

  // Find the campaign that applies the best discount — passed to server for validation
  const activeCampaign = campaigns
    .filter((c) => c.isActive && c.productIds.includes(product._id))
    .find((c) => c.discounts.length > 0);

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const handleAddToCart = (): void => {
    if (!selectedVariant) return;
    addItem({
      productId: product._id,
      variantId: selectedVariant.id,
      name: product.name,
      variantLabel: selectedVariant.label,
      price: effectivePrice,          // display price (discounted)
      basePrice: product.basePrice,   // base price sent to server as unitPrice
      campaignId: activeCampaign?._id,
      fulfillmentType: product.fulfillmentType,
      pickupAvailable: product.pickupAvailable,
      quantity: 1,
      image: product.images?.[0],
    });
  };

  return (
    <div className={styles.productCard}>
      {product.images?.[0] && (
        <div className={styles.productCard__image}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.images[0]} alt={product.name} />
        </div>
      )}
      <div className={styles.productCard__body}>
        <h3 className={styles.productCard__name}>{product.name}</h3>
        {product.description && (() => {
          const text = product.description
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<\/p>/gi, '\n')
            .replace(/<\/li>/gi, '\n')
            .replace(/<li>/gi, '• ')
            .replace(/<[^>]*>/g, '')
            .replace(/&nbsp;/g, ' ')
            .replace(/\n{3,}/g, '\n\n')
            .trim();
          const lines = text.split('\n');
          return (
            <p className={styles.productCard__desc}>
              {lines.map((line, i) => (
                <React.Fragment key={i}>
                  {line}{i < lines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>
          );
        })()}

        <div className={styles.productCard__price}>
          {discounted ? (
            <>
              <span className={styles.productCard__originalPrice}>
                {formatPrice(product.basePrice)}
              </span>
              <span className={styles.productCard__salePrice}>
                {formatPrice(effectivePrice)}
              </span>
            </>
          ) : (
            <span>{formatPrice(effectivePrice)}</span>
          )}
        </div>

        {availableVariants.length > 1 && (
          <select
            className={styles.variantSelect}
            value={selectedVariant?.id ?? ''}
            onChange={(e) => {
              const v = availableVariants.find((av) => av.id === e.target.value) ?? null;
              setSelectedVariant(v);
            }}
            aria-label="Select variant"
          >
            {availableVariants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label} — {formatPrice(v.price)}
              </option>
            ))}
          </select>
        )}
      </div>

      <button
        type="button"
        className={styles.addToCartBtn}
        onClick={handleAddToCart}
        disabled={!selectedVariant}
        aria-label={`Add ${product.name} to cart`}
      >
        Add to Cart
      </button>
    </div>
  );
};
