'use client';
import React, { useState, useCallback } from 'react';
import { useHubCampaigns } from 'hooks/api/useShop';
import { useSpace } from 'context/Space.context';
import { useTenant } from 'context/Tenant.context';
import { CampaignForm } from '../../../(hub)/shop/partials/campaigns/CampaignForm.component';
import type { ShopCampaign } from 'types/product.types';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faCopy } from '@fortawesome/pro-regular-svg-icons';
import styles from '../shop.module.scss';

export const SpaceCampaigns = (): React.ReactElement => {
  const { space } = useSpace();
  const spaceId = space._id;
  const { id: tenantId } = useTenant();
  const { campaigns: allCampaigns, loading, error, refetch } = useHubCampaigns(tenantId);
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<ShopCampaign | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopyLink = useCallback((campaignId: string): void => {
    const url = `${window.location.origin}/${tenantId}/shop/campaign/${campaignId}`;
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(campaignId);
      setTimeout(() => setCopied(null), 2000);
    });
  }, [tenantId]);

  // Show campaigns belonging to this space + hub-wide campaigns (spaceId === null)
  const campaigns = allCampaigns.filter((c) => c.spaceId === spaceId || c.spaceId === null);

  const formatDate = (iso?: string): string =>
    iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';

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
              <div className={styles.campaignRow__actions}>
                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={() => setEditing(c)}
                  title="Edit campaign"
                  aria-label="Edit campaign"
                >
                  <FontAwesomeIcon icon={faPenToSquare} />
                </button>
                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={() => handleCopyLink(c._id)}
                  title={copied === c._id ? 'Copied!' : 'Copy link'}
                  aria-label="Copy campaign link"
                >
                  <FontAwesomeIcon icon={faCopy} style={{ color: copied === c._id ? 'var(--color-primary)' : undefined }} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
