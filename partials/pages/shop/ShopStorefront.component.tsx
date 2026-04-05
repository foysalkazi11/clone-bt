'use client';
import React, { useState } from 'react';
import { useSpace } from 'context/Space.context';
import { useSpaceProducts, useSpaceCampaigns } from 'hooks/api/useShop';
import { useCart } from 'hooks/api/useCart';
import { ProductGrid } from './partials/ProductGrid.component';
import { CartDrawer } from './partials/CartDrawer.component';
import BigTopaCheckout from 'partials/organism/BigTopaCheckout/BigTopaCheckout.component';
import styles from './shop.module.scss';

type Params = { tenant: string; space: string; room: string };

interface ShopStorefrontProps {
  params: Params;
}

export const ShopStorefront = ({ params: _params }: ShopStorefrontProps): React.ReactElement => {
  const { space } = useSpace();
  const spaceId = space._id;
  const { products, loading: loadingProducts, error: productsError } = useSpaceProducts(spaceId);
  const { campaigns, loading: loadingCampaigns } = useSpaceCampaigns(spaceId);
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const loading = loadingProducts || loadingCampaigns;

  return (
    <div className={styles.storefront}>
      <div className={styles.storefront__header}>
        <h1 className={styles.storefront__title}>Shop</h1>
        <button
          type="button"
          className={styles.cartBtn}
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
        >
          Cart {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
        </button>
      </div>

      {productsError && <div className={styles.error}>{productsError}</div>}

      {loading ? (
        <div className={styles.loading}>Loading products…</div>
      ) : products.length === 0 ? (
        <div className={styles.empty}>No products available yet.</div>
      ) : (
        <ProductGrid products={products} campaigns={campaigns} />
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
          void orderId; // confirmation shown inside BigTopaCheckout before close
        }}
      />
    </div>
  );
};
