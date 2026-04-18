"use client";
import React, { useState, useCallback } from "react";
import { useHubCampaigns, useDeleteCampaign, usePublishCampaign, useGetCampaignViews } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import { CampaignForm } from "./CampaignForm.component";
import type { ShopCampaign } from "types/product.types";
import styles from "../../shop.module.scss";

interface CampaignListProps {
  params: Params;
}

// Inline view count — one query per row, acceptable for admin list
const CampaignViewBadge = ({ campaignId }: { campaignId: string }): React.ReactElement => {
  const { totalViews, loading } = useGetCampaignViews(campaignId);
  if (loading) return <span className={styles.badge}>Views: …</span>;
  return <span className={styles.badge}>{totalViews} view{totalViews !== 1 ? "s" : ""}</span>;
};

export const CampaignList = ({ params }: CampaignListProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const { campaigns, loading, error, refetch } = useHubCampaigns(tenantId);
  const { deleteCampaign, loading: deleting } = useDeleteCampaign();
  const { publishCampaign, loading: publishing } = usePublishCampaign();
  const [editing, setEditing] = useState<ShopCampaign | null>(null);
  const [creating, setCreating] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopyLink = useCallback((campaignId: string): void => {
    const url = `${window.location.origin}/${params.tenant}/shop/campaign/${campaignId}`;
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(campaignId);
      setTimeout(() => setCopied(null), 2000);
    });
  }, [params.tenant]);

  const handleDelete = async (id: string): Promise<void> => {
    if (!window.confirm("Delete this campaign? This cannot be undone.")) return;
    await deleteCampaign(id);
    refetch();
  };

  const handlePublishToStream = async (campaign: ShopCampaign): Promise<void> => {
    await publishCampaign(campaign._id, "stream");
    refetch();
  };

  const handleSave = (): void => {
    setEditing(null);
    setCreating(false);
    refetch();
  };

  const formatDateRange = (start?: string, end?: string): string => {
    if (!start && !end) return "Always visible";
    if (start && !end) return `From ${start.slice(0, 10)}`;
    if (!start && end) return `Until ${end.slice(0, 10)}`;
    return `${start!.slice(0, 10)} → ${end!.slice(0, 10)}`;
  };

  if (creating || editing) {
    const handleBack = (): void => {
      setCreating(false);
      setEditing(null);
    };
    return (
      <>
        <div className={styles.formNav}>
          <button type="button" className={styles.backBtn} onClick={handleBack}>
            ← Campaigns
          </button>
        </div>
        <CampaignForm
          campaign={editing ?? undefined}
          onSave={handleSave}
          onCancel={handleBack}
        />
      </>
    );
  }

  return (
    <div className={styles.panel}>
      <div className={styles.panel__toolbar}>
        <button
          type="button"
          className={styles.btnPrimary}
          onClick={() => setCreating(true)}
        >
          + New Campaign
        </button>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {loading ? (
        <div className={styles.loading}>Loading campaigns…</div>
      ) : campaigns.length === 0 ? (
        <div className={styles.empty}>
          No campaigns yet.{" "}
          <button
            type="button"
            className={styles.linkBtn}
            onClick={() => setCreating(true)}
          >
            Create your first campaign
          </button>
        </div>
      ) : (
        <div className={styles.campaignList}>
          {campaigns.map((campaign) => (
            <div key={campaign._id} className={styles.campaignCard}>
              <div className={styles.campaignCard__main}>
                <div className={styles.campaignCard__name}>{campaign.name}</div>

                <div className={styles.campaignCard__meta}>
                  <span className={styles.badge}>
                    {campaign.spaceId ? "Space" : "Hub-wide"}
                  </span>
                  <span>{campaign.productIds.length} product{campaign.productIds.length !== 1 ? "s" : ""}</span>
                  {campaign.discounts.length > 0 && (
                    <span>{campaign.discounts.length} discount{campaign.discounts.length !== 1 ? "s" : ""}</span>
                  )}
                  <span className={styles.campaignCard__dates}>
                    {formatDateRange(campaign.startDate, campaign.endDate)}
                  </span>
                  <CampaignViewBadge campaignId={campaign._id} />
                </div>

                {campaign.description && (
                  <p className={styles.campaignCard__desc}>{campaign.description}</p>
                )}
              </div>

              <div className={styles.campaignCard__status}>
                <span
                  className={`${styles.statusBadge} ${
                    campaign.isActive
                      ? styles["statusBadge--active"]
                      : styles["statusBadge--draft"]
                  }`}
                >
                  {campaign.isActive ? "Active" : "Inactive"}
                </span>
                {campaign.isPublished && (
                  <span className={`${styles.statusBadge} ${styles["statusBadge--published"]}`}>
                    Published
                  </span>
                )}
              </div>

              <div className={styles.campaignCard__actions}>
                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={() => setEditing(campaign)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className={styles.actionBtn}
                  onClick={() => handleCopyLink(campaign._id)}
                  title="Copy shareable link"
                >
                  {copied === campaign._id ? "Copied!" : "Copy Link"}
                </button>

                {!campaign.isPublished && campaign.isActive && (
                  <button
                    type="button"
                    className={styles.btnSecondary}
                    onClick={() => handlePublishToStream(campaign)}
                    disabled={publishing}
                    title="Pin to space stream"
                  >
                    Pin to Stream
                  </button>
                )}

                <button
                  type="button"
                  className={`${styles.actionBtn} ${styles["actionBtn--danger"]}`}
                  onClick={() => handleDelete(campaign._id)}
                  disabled={deleting}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
