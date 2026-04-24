"use client";

import React from "react";
import type { ShopCampaign } from "types/product.types";
import styles from "./DashCard.module.scss";

interface CampaignDashCardProps {
  campaign: ShopCampaign;
  onClick: () => void;
}

const STRIP_COUNT = 5;

const CampaignDashCard = ({ campaign, onClick }: CampaignDashCardProps): React.ReactElement => {
  const stripUrls = campaign.stripProductImages ?? [];
  const hasStrip = stripUrls.length > 0;
  const productCount = campaign.productIds.length;

  return (
    <div className={styles.dashCard} onClick={onClick} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onClick(); }}
      aria-label={`View campaign: ${campaign.name}`}
    >
      <div className={styles.dashCard__strip}>
        {hasStrip
          ? stripUrls.slice(0, STRIP_COUNT).map((url, i) => (
              <img key={i} src={url} alt="" className={styles.dashCard__stripImg} />
            ))
          : (
            <div className={styles.dashCard__stripPlaceholder}>
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          )
        }
      </div>
      <div className={styles.dashCard__body}>
        <div className={styles.dashCard__titleRow}>
          <span className={styles.dashCard__name}>{campaign.name}</span>
          <span className={styles.dashCard__meta}>
            {productCount} {productCount === 1 ? "item" : "items"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CampaignDashCard;
