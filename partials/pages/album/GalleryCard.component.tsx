'use client';
import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faImages, faTrash, faGlobe, faLock, faLink, faCheck, faEllipsisVertical,
} from '@fortawesome/pro-regular-svg-icons';
import { useTenant } from 'context/Tenant.context';
import type { Gallery, Photo } from 'types/album.types';
import styles from './GalleryCard.module.scss';

interface GalleryCardProps {
  gallery: Gallery;
  onEdit: () => void;
  onDelete: () => void;
  onPublishToggle?: (galleryId: string, isPublished: boolean) => void;
}

const getStripSrc = (photo: Photo): string => {
  if (photo.mediaType === 'video' && !photo.videoLinkUrl) return '/icons/video-placeholder.svg';
  return photo.url || '/icons/video-placeholder.svg';
};

const STRIP_COUNT = 5;

const GalleryCard = ({ gallery, onEdit, onDelete, onPublishToggle }: GalleryCardProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const photoCount = gallery.photoCount;
  // stripPhotoUrls populated by backend (priority 22); fall back to photos array when entering a gallery
  const stripUrls: string[] = gallery.stripPhotoUrls
    ?? (gallery.photos ?? []).slice(0, STRIP_COUNT).map(getStripSrc);
  const hasPhotos = stripUrls.length > 0;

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
    const url = `${window.location.origin}/${tenantId}/gallery/${gallery._id}`;
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setMenuOpen(false);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePublishToggle = (): void => {
    setMenuOpen(false);
    onPublishToggle?.(gallery._id, !gallery.isPublished);
  };

  const handleDelete = (): void => {
    setMenuOpen(false);
    onDelete();
  };

  return (
    <div className={styles.card}>
      {/* Image strip */}
      <button
        type="button"
        className={styles.card__strip}
        onClick={onEdit}
        aria-label={`Open ${gallery.name}`}
        tabIndex={-1}
      >
        {hasPhotos ? (
          <>
            {stripUrls.map((src, i) => (
              <img key={i} src={src} alt="" className={styles.card__stripImg} />
            ))}
            {Array.from({ length: Math.max(0, STRIP_COUNT - stripUrls.length) }).map((_, i) => (
              <div key={`empty-${i}`} className={styles.card__stripEmpty} aria-hidden="true" />
            ))}
          </>
        ) : (
          <div className={styles.card__stripPlaceholder} aria-hidden="true">
            <FontAwesomeIcon icon={faImages} />
          </div>
        )}
      </button>

      {/* Body — name + 3-dot on same row */}
      <div className={styles.card__body}>
        <div className={styles.card__titleRow}>
          <button type="button" className={styles.card__nameBtn} onClick={onEdit}>
            {gallery.name}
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
                {gallery.isPublished && (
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
                  <FontAwesomeIcon icon={gallery.isPublished ? faLock : faGlobe} />
                  {gallery.isPublished ? 'Unpublish' : 'Publish'}
                </button>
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
              </div>
            )}
          </div>
        </div>
        <p className={styles.card__meta}>
          {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
          {gallery.viewCount !== undefined && (
            <span className={styles.card__views}>{gallery.viewCount} views</span>
          )}
          <span className={`${styles.card__badge} ${gallery.isPublished ? styles['card__badge--published'] : styles['card__badge--draft']}`}>
            <FontAwesomeIcon icon={gallery.isPublished ? faGlobe : faLock} />
            {gallery.isPublished ? 'Published' : 'Draft'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default GalleryCard;
