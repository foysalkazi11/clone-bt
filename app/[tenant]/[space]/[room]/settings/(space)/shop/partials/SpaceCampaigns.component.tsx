'use client';
import React, { useState } from 'react';
import { useSpaceCampaigns } from 'hooks/api/useShop';
import { useSpace } from 'context/Space.context';
import { CampaignForm } from '../../../(hub)/shop/partials/campaigns/CampaignForm.component';
import type { ShopCampaign } from 'types/product.types';
import styles from '../shop.module.scss';

export const SpaceCampaigns = (): React.ReactElement => {
  const { space } = useSpace();
  const spaceId = space._id;
  const { campaigns, loading, error, refetch } = useSpaceCampaigns(spaceId);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<ShopCampaign | null>(null);

  const formatDate = (iso?: string): string =>
    iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';

  if (creating || editing) {
    return (
      <div className={styles.panel}>
        <CampaignForm
          defaultSpaceId={spaceId}
          campaign={editing ?? undefined}
          onSave={() => { setCreating(false); setEditing(null); refetch(); }}
          onCancel={() => { setCreating(false); setEditing(null); }}
        />
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.campaignNote}>
        <strong>Hub-wide campaigns</strong> automatically apply to this space. Create a{' '}
        <strong>space campaign</strong> to target promotions specifically to shoppers here.
      </div>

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
            <div key={c._id} className={styles.campaignRow}>
              <div>
                <div className={styles.campaignRow__name}>{c.name}</div>
                <div className={styles.campaignRow__meta}>
                  {c.productIds.length} product{c.productIds.length !== 1 ? 's' : ''}
                  {c.startDate || c.endDate
                    ? ` · ${formatDate(c.startDate)} – ${formatDate(c.endDate)}`
                    : ' · Always visible'}
                </div>
              </div>
              <button
                type="button"
                style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem', border: '1px solid var(--border)', borderRadius: '0.375rem', background: 'none', cursor: 'pointer' }}
                onClick={() => setEditing(c)}
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
