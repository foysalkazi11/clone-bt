'use client';
import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTag, faTrash, faGlobe, faLock, faLink, faCheck,
  faEllipsisVertical, faPenToSquare, faStream,
} from '@fortawesome/pro-regular-svg-icons';
import type { ShopCampaign } from 'types/product.types';
import styles from './CampaignCard.module.scss';

interface CampaignCardProps {
  campaign: ShopCampaign;
  tenantId: string;
  onView?: () => void;
  onEdit: () => void;
  onPublishToggle: (campaignId: string, isPublished: boolean) => void;
  onDelete?: () => void;
  onPinToStream?: () => void;
}

const STRIP_COUNT = 5;

const formatDateRange = (start?: string, end?: string): string => {
  if (!start && !end) return 'No date restrictions';
  const fmt = (iso: string): string =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  if (start && !end) return `From ${fmt(start)}`;
  if (!start && end) return `Until ${fmt(end)}`;
  return `${fmt(start!)} – ${fmt(end!)}`;
};

const CampaignCard = ({
  campaign,
  tenantId,
  onView,
  onEdit,
  onPublishToggle,
  onDelete,
  onPinToStream,
}: CampaignCardProps): React.ReactElement => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const stripImages = (campaign.stripProductImages ?? []).slice(0, STRIP_COUNT);
  const hasImages = stripImages.length > 0;
  const productCount = campaign.productIds.length;

  useEffect(() => {
    if (!menuOpen) return;
    const onMouseDown = (e: MouseEvent): void => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [menuOpen]);

  const handleCopyLink = (): void => {
    const url = `${window.location.origin}/${tenantId}/shop/campaign/${campaign._id}`;
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setMenuOpen(false);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePublishToggle = (): void => {
    setMenuOpen(false);
    onPublishToggle(campaign._id, !campaign.isPublished);
  };

  const handleDelete = (): void => {
    setMenuOpen(false);
    onDelete?.();
  };

  const handlePinToStream = (): void => {
    setMenuOpen(false);
    onPinToStream?.();
  };

  return (
    <div className={styles.card}>
      {/* Product image strip */}
      <button
        type="button"
        className={styles.card__strip}
        onClick={onView ?? onEdit}
        aria-label={`View ${campaign.name} in shop`}
        tabIndex={-1}
      >
        {hasImages ? (
          <>
            {stripImages.map((src, i) => (
              <img key={i} src={src} alt="" className={styles.card__stripImg} />
            ))}
            {Array.from({ length: Math.max(0, STRIP_COUNT - stripImages.length) }).map((_, i) => (
              <div key={`empty-${i}`} className={styles.card__stripEmpty} aria-hidden="true" />
            ))}
          </>
        ) : (
          <div className={styles.card__stripPlaceholder} aria-hidden="true">
            <FontAwesomeIcon icon={faTag} />
          </div>
        )}
      </button>

      {/* Body — name + 3-dot on same row */}
      <div className={styles.card__body}>
        <div className={styles.card__titleRow}>
          <button type="button" className={styles.card__nameBtn} onClick={onView ?? onEdit}>
            {campaign.name}
          </button>
          <div ref={menuRef} className={styles.card__menuWrap}>
            <button
              type="button"
              className={styles.card__dots}
              onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); }}
              aria-label="More options"
              aria-expanded={menuOpen}
            >
              <FontAwesomeIcon icon={faEllipsisVertical} />
            </button>
            {menuOpen && (
              <div className={styles.card__dropdown} role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className={styles.card__dropItem}
                  onClick={() => { setMenuOpen(false); onEdit(); }}
                >
                  <FontAwesomeIcon icon={faPenToSquare} />
                  Edit
                </button>
                {campaign.isPublished && (
                  <button
                    type="button"
                    role="menuitem"
                    className={styles.card__dropItem}
                    onClick={handleCopyLink}
                  >
                    <FontAwesomeIcon icon={copied ? faCheck : faLink} />
                    {copied ? 'Copied!' : 'Copy link'}
                  </button>
                )}
                <button
                  type="button"
                  role="menuitem"
                  className={styles.card__dropItem}
                  onClick={handlePublishToggle}
                >
                  <FontAwesomeIcon icon={campaign.isPublished ? faLock : faGlobe} />
                  {campaign.isPublished ? 'Unpublish' : 'Publish'}
                </button>
                {onPinToStream && campaign.isActive && (
                  <button
                    type="button"
                    role="menuitem"
                    className={styles.card__dropItem}
                    onClick={handlePinToStream}
                  >
                    <FontAwesomeIcon icon={faStream} />
                    Pin to stream
                  </button>
                )}
                {onDelete && (
                  <>
                    <div className={styles.card__dropDivider} aria-hidden="true" />
                    <button
                      type="button"
                      role="menuitem"
                      className={`${styles.card__dropItem} ${styles['card__dropItem--danger']}`}
                      onClick={handleDelete}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                      Delete
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        <p className={styles.card__meta}>
          {productCount} {productCount === 1 ? 'product' : 'products'}
          <span className={styles.card__dot}>·</span>
          <span className={styles.card__window}>{formatDateRange(campaign.startDate, campaign.endDate)}</span>
          <span className={`${styles.card__badge} ${campaign.isPublished ? styles['card__badge--published'] : styles['card__badge--draft']}`}>
            <FontAwesomeIcon icon={campaign.isPublished ? faGlobe : faLock} />
            {campaign.isPublished ? 'Published' : 'Draft'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default CampaignCard;
