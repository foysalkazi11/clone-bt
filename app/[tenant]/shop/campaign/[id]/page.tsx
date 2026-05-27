'use client';
import React from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { CampaignLanding } from 'partials/pages/shop/CampaignLanding.component';

type Params = { tenant: string; id: string };

const CampaignLandingPage = (): React.ReactElement => {
  const params = useParams() as Params;
  const searchParams = useSearchParams();

  return (
    <CampaignLanding
      campaignId={params.id}
      tenant={params.tenant}
      ref={searchParams.get('ref') ?? undefined}
      sourceType={searchParams.get('sourceType') ?? 'external'}
      sourceId={searchParams.get('sourceId') ?? undefined}
    />
  );
};

export default CampaignLandingPage;
