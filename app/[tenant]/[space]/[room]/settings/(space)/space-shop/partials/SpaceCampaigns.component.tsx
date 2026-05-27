'use client';
import React, { useState } from 'react';
import { useHubCampaigns, useUpdateCampaign } from 'hooks/api/useShop';
import { useSpace } from 'context/Space.context';
import { useTenant } from 'context/Tenant.context';
import { CampaignForm } from '../../../(hub)/shop/partials/campaigns/CampaignForm.component';
import CampaignCard from '../../../(hub)/shop/partials/campaigns/CampaignCard.component';
import type { ShopCampaign } from 'types/product.types';
import styles from '../shop.module.scss';

export const SpaceCampaigns = (): React.ReactElement => {
  const { space } = useSpace();
  const spaceId = space._id;
  const { id: tenantId } = useTenant();
  const { campaigns: allCampaigns, loading, error, refetch } = useHubCampaigns(tenantId);
  const { updateCampaign } = useUpdateCampaign();
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<ShopCampaign | null>(null);

  // Show campaigns belonging to this space + hub-wide campaigns (spaceId === null)
  const campaigns = allCampaigns.filter((c) => c.spaceId === spaceId || c.spaceId === null);

  const handlePublishToggle = async (id: string, isPublished: boolean): Promise<void> => {
    await updateCampaign(id, { isPublished });
    refetch();
  };

  if (creating || editing) {
    const handleBack = (): void => { setCreating(false); setEditing(null); };
    return (
      <>
        <div className={styles.formNav}>
          <button type="button" className={styles.backBtn} onClick={handleBack}>
            ← Campaigns
          </button>
        </div>
        <CampaignForm
          forcedSpaceId={spaceId}
          campaign={editing ?? undefined}
          onSave={() => { handleBack(); refetch(); }}
          onCancel={handleBack}
        />
      </>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.toolbar}>
        <button
          type="button"
          style={{ marginLeft: 'auto', padding: '0.45rem 1rem', background: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '0.375rem', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer' }}
          onClick={() => setCreating(true)}
        >
          + New Campaign
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading campaigns…</div>
      ) : campaigns.length === 0 ? (
        <div className={styles.empty}>No space-level campaigns yet.</div>
      ) : (
        <div className={styles.campaignList}>
          {campaigns.map((c) => (
            <CampaignCard
              key={c._id}
              campaign={c}
              tenantId={tenantId}
              onEdit={() => setEditing(c)}
              onPublishToggle={(id, isPublished) => void handlePublishToggle(id, isPublished)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
