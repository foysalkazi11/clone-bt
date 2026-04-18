'use client';
import React from 'react';
import { useCart } from 'hooks/api/useCart';
import styles from '../BigTopaCheckout.module.scss';

interface CartSummaryProps {
  onNext: () => void;
  onClose: () => void;
}

export const CartSummary = ({ onNext, onClose }: CartSummaryProps): React.ReactElement => {
  const { items, updateQuantity, total, requiresShipping } = useCart();

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  if (items.length === 0) {
    return (
      <div className={styles.step}>
        <div className={styles.emptyCart}>Your cart is empty.</div>
        <div className={styles.step__actions}>
          <button type="button" className={styles.btnOutline} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.step}>
      <div className={styles.cartList}>
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.variantId}`}
            className={styles.cartItem}
          >
            {item.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.image}
                alt={item.name}
                className={styles.cartItem__image}
              />
            ) : (
              <div className={styles.cartItem__imagePlaceholder}>🛍</div>
            )}

            <div className={styles.cartItem__info}>
              <div className={styles.cartItem__name}>{item.name}</div>
              {item.variantLabel && (
                <div className={styles.cartItem__variant}>{item.variantLabel}</div>
              )}
            </div>

            <div className={styles.cartItem__qty}>
              <button
                type="button"
                className={styles.cartItem__qtyBtn}
                aria-label="Decrease quantity"
                onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
              >
                −
              </button>
              <span className={styles.cartItem__qtyValue}>{item.quantity}</span>
              <button
                type="button"
                className={styles.cartItem__qtyBtn}
                aria-label="Increase quantity"
                onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
              >
                +
              </button>
            </div>

            <div className={styles.cartItem__price}>
              {formatPrice(item.price * item.quantity)}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.summary__total}>
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
        {requiresShipping && (
          <div className={styles.summary__shipping}>Shipping calculated at next step</div>
        )}
      </div>

      <div className={styles.step__actions}>
        <button type="button" className={styles.btnOutline} onClick={onClose}>
          Cancel
        </button>
        <button type="button" className={styles.btnPrimary} onClick={onNext}>
          Continue
        </button>
      </div>
    </div>
  );
};
