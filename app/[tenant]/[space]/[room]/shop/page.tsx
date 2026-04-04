'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import { useFitContext } from 'context/Fit.context';
import { FEATURE_KEYS } from 'constants/featureKeys';
import { ShopStorefront } from 'partials/pages/shop/ShopStorefront.component';
import styles from 'partials/pages/shop/shop.module.scss';

type Params = { tenant: string; space: string; room: string };

const ShopPage = (): React.ReactElement => {
  const { getFeatureAccess } = useFitContext();
  const params = useParams() as Params;

  if (getFeatureAccess(FEATURE_KEYS.MOD_SHOP) === 'hide') {
    return (
      <div className={styles.shopGated}>
        Shop is not available on your current plan.
      </div>
    );
  }

  return <ShopStorefront params={params} />;
};

export default ShopPage;
