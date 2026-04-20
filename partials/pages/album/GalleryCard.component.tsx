'use client';
import React, { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPenToSquare, faTrash, faGlobe, faLock, faLink, faCheck, faEllipsisVertical,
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

const GalleryCard = ({ gallery, onEdit, onDelete, onPublishToggle }: GalleryCardProps): React.ReactElement => {
  const { id: tenantId } = useTenant();
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const photoCount = gallery.photoCount;
  const stripPhotos = gallery.photos.slice(0, 3);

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
        {stripPhotos.map((p) => (
          <img key={p._id} src={getStripSrc(p)} alt="" className={styles.card__stripImg} />
        ))}
        {Array.from({ length: Math.max(0, 3 - stripPhotos.length) }).map((_, i) => (
          <div key={`empty-${i}`} className={styles.card__stripEmpty} aria-hidden="true" />
        ))}
      </button>

      {/* Body */}
      <div className={styles.card__body}>
        <button type="button" className={styles.card__nameBtn} onClick={onEdit}>
          {gallery.name}
        </button>
        <p className={styles.card__meta}>
          {photoCount} {photoCount === 1 ? 'photo' : 'photos'}
          <span className={`${styles.card__badge} ${gallery.isPublished ? styles['card__badge--published'] : styles['card__badge--draft']}`}>
            <FontAwesomeIcon icon={gallery.isPublished ? faGlobe : faLock} />
            {gallery.isPublished ? 'Published' : 'Draft'}
          </span>
        </p>
      </div>

      {/* Footer — hover-only edit + always-visible 3-dot */}
      <div className={styles.card__footer}>
        <button
          type="button"
          className={styles.card__edit}
          onClick={onEdit}
          aria-label={`Open ${gallery.name}`}
        >
          <FontAwesomeIcon icon={faPenToSquare} />
        </button>
        <div ref={menuRef} className={styles.card__menuWrap}>
          <button
            type="button"
            className={styles.card__dots}
            onClick={() => setMenuOpen((v) => !v)}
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
                onClick={handleCopyLink}
              >
                <FontAwesomeIcon icon={copied ? faCheck : faLink} />
                {copied ? 'Copied!' : 'Copy link'}
              </button>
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
    </div>
  );
};

export default GalleryCard;
