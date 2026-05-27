"use client";
import React, { useState } from "react";
import { useHubCampaigns, useDeleteCampaign, usePublishCampaign, useUpdateCampaign } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import { usePanel } from "context/Panel.context";
import { CampaignForm } from "./CampaignForm.component";
import CampaignCard from "./CampaignCard.component";
import type { ShopCampaign } from "types/product.types";
import styles from "../../shop.module.scss";

interface CampaignListProps {
  params: Params;
}

export const CampaignList = ({ params }: CampaignListProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const { campaigns, loading, error, refetch } = useHubCampaigns(tenantId);
  const { openPanel, openShop } = usePanel();
  const { deleteCampaign } = useDeleteCampaign();
  const { publishCampaign } = usePublishCampaign();
  const { updateCampaign } = useUpdateCampaign();
  const [editing, setEditing] = useState<ShopCampaign | null>(null);
  const [creating, setCreating] = useState(false);

  const handleDelete = async (id: string): Promise<void> => {
    if (!window.confirm("Delete this campaign? This cannot be undone.")) return;
    await deleteCampaign(id);
    refetch();
  };

  const handlePublishToggle = async (id: string, isPublished: boolean): Promise<void> => {
    await updateCampaign(id, { isPublished });
    refetch();
  };

  const handlePinToStream = async (campaign: ShopCampaign): Promise<void> => {
    await publishCampaign(campaign._id, "stream");
    refetch();
  };

  const handleSave = (): void => {
    setEditing(null);
    setCreating(false);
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
          <button type="button" className={styles.linkBtn} onClick={() => setCreating(true)}>
            Create your first campaign
          </button>
        </div>
      ) : (
        <div className={styles.campaignList}>
          {campaigns.map((campaign) => (
            <CampaignCard
              key={campaign._id}
              campaign={campaign}
              tenantId={tenantId}
              onView={() => { openPanel("right"); openShop(campaign._id); }}
              onEdit={() => setEditing(campaign)}
              onPublishToggle={(id, isPublished) => void handlePublishToggle(id, isPublished)}
              onDelete={() => void handleDelete(campaign._id)}
              onPinToStream={() => void handlePinToStream(campaign)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
