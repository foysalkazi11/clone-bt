'use client';
import React from 'react';
import { useCart } from 'hooks/api/useCart';
import styles from '../shop.module.scss';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartDrawer = ({
  open,
  onClose,
  onCheckout,
}: CartDrawerProps): React.ReactElement | null => {
  const { items, total, itemCount, removeItem, updateQuantity } = useCart();

  if (!open) return null;

  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  return (
    <>
      <div
        className={styles.drawerBackdrop}
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      <aside className={styles.drawer} aria-label="Shopping cart">
        <div className={styles.drawer__header}>
          <h2 className={styles.drawer__title}>Cart ({itemCount})</h2>
          <button
            type="button"
            className={styles.drawer__close}
            onClick={onClose}
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>

        <div className={styles.drawer__body}>
          {items.length === 0 ? (
            <p className={styles.empty}>Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={`${item.productId}:${item.variantId}`} className={styles.cartItem}>
                <div className={styles.cartItem__info}>
                  <span className={styles.cartItem__name}>{item.name}</span>
                  {item.variantLabel && (
                    <span className={styles.cartItem__variant}>{item.variantLabel}</span>
                  )}
                </div>
                <div className={styles.cartItem__controls}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => {
                      if (item.quantity > 1) {
                        updateQuantity(item.productId, item.variantId, item.quantity - 1);
                      } else {
                        removeItem(item.productId, item.variantId);
                      }
                    }}
                  >
                    &minus;
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      updateQuantity(item.productId, item.variantId, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
                <span className={styles.cartItem__subtotal}>
                  {formatPrice(item.price * item.quantity)}
                </span>
                <button
                  type="button"
                  className={styles.cartItem__remove}
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeItem(item.productId, item.variantId)}
                >
                  &times;
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.drawer__footer}>
            <div className={styles.drawer__total}>
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button type="button" className={styles.checkoutBtn} onClick={onCheckout}>
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
