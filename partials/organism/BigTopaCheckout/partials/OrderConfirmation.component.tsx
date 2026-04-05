'use client';
import React from 'react';
import styles from '../BigTopaCheckout.module.scss';
import type { ShippingAddress } from 'types/order.types';
import type { Product } from 'types/product.types';

interface ConfirmedItem {
  type: string;
  productName?: string;
  variantLabel?: string;
  fulfillmentType?: string;
  quantity: number;
  unitPrice: number;   // cents
  subtotal?: number;   // cents — preferred; fallback to unitPrice * quantity
}

interface OrderConfirmationProps {
  orderId: string;
  items: ConfirmedItem[];
  shippingAddress?: ShippingAddress;
  // Phase 2: pass related products to show upsell section
  relatedProducts?: Product[];
  onClose: () => void;
}

export const OrderConfirmation = ({
  orderId,
  items,
  shippingAddress,
  // relatedProducts — Phase 2: render UpsellStep when provided
  onClose,
}: OrderConfirmationProps): React.ReactElement => {
  const formatPrice = (cents: number): string =>
    (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

  const total = items.reduce((sum, i) => sum + (i.subtotal ?? i.unitPrice * i.quantity), 0);

  return (
    <div className={styles.step}>
      <div className={styles.confirmation}>
        <div className={styles.confirmation__icon}>
          <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h2 className={styles.confirmation__title}>Order Confirmed!</h2>
        <p className={styles.confirmation__subtitle}>
          You&apos;ll receive a confirmation email shortly.
        </p>

        <div className={styles.confirmation__items}>
          {items.map((item, index) => (
            <div key={index} className={styles.confirmation__itemRow}>
              <span>
                {item.quantity}× {item.productName ?? 'Item'}
                {item.variantLabel ? ` (${item.variantLabel})` : ''}
              </span>
              <span>{formatPrice(item.subtotal ?? item.unitPrice * item.quantity)}</span>
            </div>
          ))}
          <div
            className={styles.confirmation__itemRow}
            style={{ fontWeight: 700, borderTop: '1px solid #e5e7eb', marginTop: 8, paddingTop: 8 }}
          >
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        {shippingAddress && (
          <div className={styles.confirmation__shipping}>
            <span className={styles.confirmation__shippingLabel}>Ships to</span>
            {shippingAddress.name}<br />
            {shippingAddress.line1}
            {shippingAddress.line2 ? `, ${shippingAddress.line2}` : ''}<br />
            {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zip}
          </div>
        )}

        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: 20 }}>
          Order #{orderId.slice(-8).toUpperCase()}
        </p>

        <button type="button" className={styles.btnPrimary} onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
};
