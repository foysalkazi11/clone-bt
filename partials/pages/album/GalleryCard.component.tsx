'use client';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare, faTrash, faGlobe, faLock, faLink, faCheck } from '@fortawesome/pro-regular-svg-icons';
import { useTenant } from 'context/Tenant.context';
import type { Gallery } from 'types/album.types';
import styles from './GalleryCard.module.scss';

interface GalleryCardProps {
  gallery: Gallery;
  onEdit: () => void;
  onDelete: () => void;
}

const GalleryCard = ({ gallery, onEdit, onDelete }: GalleryCardProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const [copied, setCopied] = useState(false);
  const photoCount = gallery.photoCount;

  const handleCopyLink = (): void => {
    const url = `${window.location.origin}/${tenantId}/gallery/${gallery._id}`;
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className={styles.card}>
      <div className={styles.card__body}>
        <p className={styles.card__name}>{gallery.name}</p>
        <p className={styles.card__meta}>
          {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
          <span className={`${styles.card__badge} ${gallery.isPublished ? styles['card__badge--published'] : styles['card__badge--draft']}`}>
            <FontAwesomeIcon icon={gallery.isPublished ? faGlobe : faLock} />
            {gallery.isPublished ? 'Published' : 'Draft'}
          </span>
        </p>
        {gallery.description && (
          <p className={styles.card__desc}>{gallery.description}</p>
        )}
      </div>
      <div className={styles.card__actions}>
        {gallery.isPublished && (
          <button
            type="button"
            className={`${styles.card__btn} ${copied ? styles['card__btn--copied'] : ''}`}
            onClick={handleCopyLink}
            aria-label={copied ? 'Link copied' : 'Copy shareable link'}
            title={copied ? 'Copied!' : 'Copy link'}
          >
            <FontAwesomeIcon icon={copied ? faCheck : faLink} />
          </button>
        )}
        <button
          type="button"
          className={styles.card__btn}
          onClick={onEdit}
          aria-label={`Edit ${gallery.name}`}
        >
          <FontAwesomeIcon icon={faPenToSquare} />
        </button>
        <button
          type="button"
          className={`${styles.card__btn} ${styles['card__btn--danger']}`}
          onClick={onDelete}
          aria-label={`Delete ${gallery.name}`}
        >
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </div>
    </div>
  );
};

export default GalleryCard;
