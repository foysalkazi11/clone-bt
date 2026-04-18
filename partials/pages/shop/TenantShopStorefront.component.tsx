'use client';
import React, { useState } from 'react';
import { useTenant } from 'context/Tenant.context';
import { useHubProducts, useHubCampaigns } from 'hooks/api/useShop';
import { useCart } from 'hooks/api/useCart';
import { ProductGrid } from './partials/ProductGrid.component';
import { CartDrawer } from './partials/CartDrawer.component';
import BigTopaCheckout from 'partials/organism/BigTopaCheckout/BigTopaCheckout.component';
import styles from './shop.module.scss';

type Params = { tenant: string };

interface TenantShopStorefrontProps {
  params: Params;
}

export const TenantShopStorefront = ({ params: _params }: TenantShopStorefrontProps): React.ReactElement => {
  const { id: tenantId, name: tenantName } = useTenant();
  const { products, loading: loadingProducts, error: productsError } = useHubProducts(tenantId, 'ACTIVE');
  const { campaigns, loading: loadingCampaigns } = useHubCampaigns(tenantId);
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const loading = loadingProducts || loadingCampaigns;

  return (
    <div className={styles.storefront}>
      <div className={styles.storefront__header}>
        <h1 className={styles.storefront__title}>{tenantName ? `${tenantName} Store` : 'Store'}</h1>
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
          void orderId;
        }}
      />
    </div>
  );
};
