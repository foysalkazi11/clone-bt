'use client';
// Phase 2 stub — "While you're here..." related products upsell.
//
// Flow (Phase 2):
//   OrderConfirmation passes relatedProducts[] → UpsellStep renders product grid
//   User adds item → CartProvider pre-populates → BigTopaCheckout resets to CartSummary
//   Fresh useShopCheckout transaction starts (sequential, never mixed PaymentIntent)
//
// MVP: this component is never rendered. BigTopaCheckout omits relatedProducts prop.

import React from 'react';
import type { Product } from 'types/product.types';

interface UpsellStepProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSkip: () => void;
}

export const UpsellStep = ({ products, onAddToCart, onSkip }: UpsellStepProps): React.ReactElement => {
  void products;
  void onAddToCart;

  return (
    <div style={{ padding: '32px', textAlign: 'center' }}>
      <p style={{ color: '#6b7280', fontSize: '0.9375rem' }}>
        While you&apos;re here… (Phase 2)
      </p>
      <button
        type="button"
        onClick={onSkip}
        style={{
          marginTop: 16,
          padding: '12px 24px',
          border: 'none',
          background: '#16a34a',
          color: '#fff',
          borderRadius: 8,
          cursor: 'pointer',
        }}
      >
        Done
      </button>
    </div>
  );
};
