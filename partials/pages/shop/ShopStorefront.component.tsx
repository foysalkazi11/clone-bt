'use client';
import React, { useState } from 'react';
import { useSpace } from 'context/Space.context';
import { useSpaceProducts, useSpaceCampaigns } from 'hooks/api/useShop';
import { useCart } from 'hooks/api/useCart';
import { ProductGrid } from './partials/ProductGrid.component';
import { CartDrawer } from './partials/CartDrawer.component';
import BigTopaCheckout from 'partials/organism/BigTopaCheckout/BigTopaCheckout.component';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faPenToSquare, faArrowLeft } from '@fortawesome/pro-solid-svg-icons';
import { usePanel } from 'context/Panel.context';
import styles from './shop.module.scss';

type Params = { tenant: string; space: string; room: string };

interface ShopStorefrontProps {
  params: Params;
  isAdmin?: boolean;
  onAdminClick?: () => void;
}

export const ShopStorefront = ({ params: _params, isAdmin, onAdminClick }: ShopStorefrontProps): React.ReactElement => {
  const { space } = useSpace();
  const spaceId = space._id;
  const { closePanel } = usePanel();
  const { products, loading: loadingProducts, error: productsError } = useSpaceProducts(spaceId);
  const { campaigns, loading: loadingCampaigns } = useSpaceCampaigns(spaceId);
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const loading = loadingProducts || loadingCampaigns;

  return (
    <div className={styles.storefront}>
      <div className={styles.storefront__header}>
        <button
          type="button"
          className={styles.adminBtn}
          onClick={() => closePanel('right')}
          aria-label="Close shop"
          title="Close"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h1 className={styles.storefront__title}>Shop</h1>
        <div className={styles.storefront__actions}>
          {isAdmin && onAdminClick && (
            <button
              type="button"
              className={styles.adminBtn}
              onClick={onAdminClick}
              aria-label="Manage shop"
              title="Manage products &amp; campaigns"
            >
              <FontAwesomeIcon icon={faPenToSquare} />
            </button>
          )}
          <button
            type="button"
            className={styles.cartBtn}
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
          >
            <FontAwesomeIcon icon={faCartShopping} />
            {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
          </button>
        </div>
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
