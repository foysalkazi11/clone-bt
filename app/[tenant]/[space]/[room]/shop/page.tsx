'use client';
import React, { useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { useFitContext } from 'context/Fit.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { usePanel } from 'context/Panel.context';
import { RoleAccessEnum } from '@type/graphql';
import { FEATURE_KEYS } from 'constants/featureKeys';
import { ShopStorefront } from 'partials/pages/shop/ShopStorefront.component';
import { CampaignLanding } from 'partials/pages/shop/CampaignLanding.component';
import { SpaceProductAssign } from '../settings/(space)/space-shop/partials/SpaceProductAssign.component';
import { SpaceCampaigns } from '../settings/(space)/space-shop/partials/SpaceCampaigns.component';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faEye, faArrowLeft } from '@fortawesome/pro-solid-svg-icons';
import styles from 'partials/pages/shop/shop.module.scss';

type TAdminTab = 'Products' | 'Campaigns';

const ShopPage = (): React.ReactElement => {
  const { getFeatureAccess } = useFitContext();
  const { currentSettingAccess } = useUserRoleAccess();
  const { closePanel } = usePanel();
  const params = useParams() as { tenant: string; space: string; room: string };
  const searchParams = useSearchParams();
  const [adminMode, setAdminMode] = useState(false);
  const [adminTab, setAdminTab] = useState<TAdminTab>('Products');

  const isAdmin = currentSettingAccess?.root !== RoleAccessEnum.Na;
  const campaignId = searchParams.get('campaign');

  if (getFeatureAccess(FEATURE_KEYS.MOD_SHOP) === 'hide') {
    return (
      <div className={styles.shopGated}>
        Shop is not available on your current plan.
      </div>
    );
  }

  if (campaignId) {
    const backUrl = `/${params.tenant}/${params.space}/${params.room}/shop`;
    return (
      <CampaignLanding
        campaignId={campaignId}
        tenant={params.tenant}
        sourceType="stream"
        backUrl={backUrl}
      />
    );
  }

  if (adminMode && isAdmin) {
    return (
      <div className={styles.storefront}>
        {/* Admin header */}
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
          <div className={styles.adminTabs}>
            <button
              type="button"
              className={`${styles.adminTab}${adminTab === 'Products' ? ` ${styles['adminTab--active']}` : ''}`}
              onClick={() => setAdminTab('Products')}
            >
              Products
            </button>
            <button
              type="button"
              className={`${styles.adminTab}${adminTab === 'Campaigns' ? ` ${styles['adminTab--active']}` : ''}`}
              onClick={() => setAdminTab('Campaigns')}
            >
              Campaigns
            </button>
          </div>
          <button
            type="button"
            className={styles.adminBtn}
            onClick={() => setAdminMode(false)}
            aria-label="Back to storefront"
            title="View storefront"
          >
            <FontAwesomeIcon icon={faEye} />
          </button>
        </div>

        {/* Admin content */}
        {adminTab === 'Products' ? (
          <SpaceProductAssign />
        ) : (
          <SpaceCampaigns />
        )}
      </div>
    );
  }

  return (
    <ShopStorefront
      params={params}
      isAdmin={isAdmin}
      onAdminClick={() => setAdminMode(true)}
    />
  );
};

export default ShopPage;
