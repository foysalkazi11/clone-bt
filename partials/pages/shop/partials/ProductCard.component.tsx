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
  const availableVariants = product.variants.filter((v) => v.isAvailable);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    availableVariants[0] ?? null,
  );

  const effectivePrice = getEffectivePrice(product, campaigns);
  const discounted = hasDiscount(product, campaigns);

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const handleAddToCart = (): void => {
    if (!selectedVariant) return;
    addItem({
      productId: product._id,
      variantId: selectedVariant.id,
      name: product.name,
      variantLabel: selectedVariant.label,
      price: effectivePrice,
      fulfillmentType: product.fulfillmentType,
      quantity: 1,
    });
  };

  return (
    <div className={styles.productCard}>
      <div className={styles.productCard__body}>
        <h3 className={styles.productCard__name}>{product.name}</h3>
        {product.description && (
          <p className={styles.productCard__desc}>{product.description}</p>
        )}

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
