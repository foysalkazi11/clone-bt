'use client';
// CampaignLanding — public-facing campaign page shared as a rich link.
// URL: /[tenant]/shop/campaign/[id]?ref=stream&sourceType=space&sourceId=[spaceId]
//
// On mount: fires recordCampaignView (fire-and-forget, no auth required).
// Shows: campaign name/description, discounted products, Add to Cart CTAs.
// Requires <CartProvider> (already in tenant shop layout).

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTenant } from 'context/Tenant.context';
import { useHubCampaigns, useHubProducts, useRecordCampaignView } from 'hooks/api/useShop';
import { useCart } from 'hooks/api/useCart';
import { CartDrawer } from './partials/CartDrawer.component';
import { ProductCard } from './partials/ProductCard.component';
import BigTopaCheckout from 'partials/organism/BigTopaCheckout/BigTopaCheckout.component';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/pro-solid-svg-icons';
import styles from './shop.module.scss';
import type { ShopCampaign } from 'types/product.types';

interface CampaignLandingProps {
  campaignId: string;
  tenant: string;
  ref?: string;
  sourceType?: string;
  sourceId?: string;
  /** Override the "back to store" URL. Defaults to /[tenant]/shop */
  backUrl?: string;
  /** Callback for back navigation — when provided, overrides backUrl routing */
  onBack?: () => void;
}

function formatDate(iso: string | null | undefined): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export const CampaignLanding = ({
  campaignId,
  tenant,
  ref,
  sourceType = 'external',
  sourceId,
  backUrl,
  onBack,
}: CampaignLandingProps): React.ReactElement => {
  const storeUrl = backUrl ?? `/${tenant}/shop`;
  const router = useRouter();
  const handleBack = onBack ?? (() => router.push(storeUrl));
  const { id: tenantId } = useTenant();
  const { campaigns, loading: campaignLoading } = useHubCampaigns(tenantId);
  const campaign = campaigns.find((c) => c._id === campaignId) ?? null;
  const { products, loading: productsLoading } = useHubProducts(tenantId, 'ACTIVE');
  const { recordView } = useRecordCampaignView();
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [viewRecorded, setViewRecorded] = useState(false);

  // Record campaign view once on mount (fire-and-forget)
  useEffect(() => {
    if (!campaignId || viewRecorded) return;
    setViewRecorded(true);
    recordView({
      campaignId,
      sourceType,
      sourceId,
      ref,
    });
  }, [campaignId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Filter products that belong to this campaign
  const campaignProducts = campaign
    ? products.filter((p) => campaign.productIds.includes(p._id))
    : [];

  // The campaign acts as its own discount context for ProductCard
  const campaignAsArray: ShopCampaign[] = campaign ? [campaign] : [];

  const loading = campaignLoading || productsLoading;

  if (loading) {
    return (
      <div className={styles.storefront}>
        <div className={styles.loading}>Loading campaign…</div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className={styles.storefront}>
        <div className={styles.empty}>Campaign not found or no longer active.</div>
        <button
          type="button"
          className={styles.addToCartBtn}
          style={{ maxWidth: '12rem' }}
          onClick={handleBack}
        >
          Visit Store
        </button>
      </div>
    );
  }

  return (
    <div className={styles.storefront}>
      {/* Campaign header */}
      <div className={styles.campaign__hero}>
        <div className={styles.campaign__heroContent}>
          <h1 className={styles.campaign__title}>{campaign.name}</h1>
          {campaign.description && (
            <p className={styles.campaign__desc}>{campaign.description}</p>
          )}
          <div className={styles.campaign__meta}>
            {campaign.startDate && (
              <span className={styles.campaign__metaItem}>
                From {formatDate(campaign.startDate)}
              </span>
            )}
            {campaign.endDate && (
              <span className={styles.campaign__metaItem}>
                Until {formatDate(campaign.endDate)}
              </span>
            )}
            {!campaign.isActive && (
              <span className={styles.campaign__badge}>Campaign ended</span>
            )}
          </div>
        </div>

        <div className={styles.campaign__actions}>
          <button
            type="button"
            className={styles.cartBtn}
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart, ${itemCount} item${itemCount !== 1 ? 's' : ''}`}
          >
            <FontAwesomeIcon icon={faCartShopping} />
            {itemCount > 0 && <span className={styles.cartBadge}>{itemCount}</span>}
          </button>
          <button
            type="button"
            className={styles.campaign__shopLink}
            onClick={handleBack}
          >
            {(onBack || backUrl) ? '← Shop' : 'View Store'}
          </button>
        </div>
      </div>

      {/* Campaign products */}
      {campaignProducts.length === 0 ? (
        <div className={styles.empty}>No products in this campaign.</div>
      ) : (
        <div className={styles.productGrid}>
          {campaignProducts.map((product) => (
            <ProductCard key={product._id} product={product} campaigns={campaignAsArray} />
          ))}
        </div>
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
        onSuccess={() => setCheckoutOpen(false)}
      />
    </div>
  );
};
