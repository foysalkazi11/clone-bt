'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import { TenantShopStorefront } from 'partials/pages/shop/TenantShopStorefront.component';

type Params = { tenant: string };

const TenantShopPage = (): React.ReactElement => {
  const params = useParams() as Params;
  return <TenantShopStorefront params={params} />;
};

export default TenantShopPage;
