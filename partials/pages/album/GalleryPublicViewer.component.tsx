'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faImages,
  faChevronLeft,
  faChevronRight,
  faXmark,
} from '@fortawesome/pro-regular-svg-icons';
import { useGallery, useRecordGalleryView } from 'hooks/api/useGallery';
import type { Photo } from 'types/album.types';
import styles from './GalleryPublicViewer.module.scss';

// ─── Fullscreen Lightbox ──────────────────────────────────────────────────────

interface LightboxProps {
  photos: Photo[];
  activeIndex: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}

const Lightbox = ({ photos, activeIndex, onIndexChange, onClose }: LightboxProps): React.ReactElement => {
  const total = photos.length;
  const prev = useCallback(() => onIndexChange((activeIndex - 1 + total) % total), [activeIndex, total, onIndexChange]);
  const next = useCallback(() => onIndexChange((activeIndex + 1) % total), [activeIndex, total, onIndexChange]);

  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [prev, next, onClose]);

  // Prevent body scroll while lightbox is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const photo = photos[activeIndex];
  if (!photo) return <></>;

  const hasFooter = photo.caption ?? photo.description ?? (photo.tags && photo.tags.length > 0);

  return (
    <div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      onClick={onClose}
    >
      <div className={styles.lightbox__content} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.lightbox__close}
          onClick={onClose}
          aria-label="Close"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>

        <span className={styles.lightbox__counter} aria-live="polite">
          {activeIndex + 1} / {total}
        </span>

        <img
          key={photo._id}
          src={photo.url}
          alt={photo.caption ?? `Photo ${activeIndex + 1}`}
          className={styles.lightbox__image}
          draggable={false}
        />

        {hasFooter && (
          <div className={styles.lightbox__footer}>
            {photo.caption && (
              <p className={styles.lightbox__caption}>{photo.caption}</p>
            )}
            {photo.description && (
              <p className={styles.lightbox__description}>{photo.description}</p>
            )}
            {photo.tags && photo.tags.length > 0 && (
              <div className={styles.lightbox__tags}>
                {photo.tags.map((tag) => (
                  <span key={tag} className={styles.lightbox__tag}>{tag}</span>
                ))}
              </div>
            )}
          </div>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              className={`${styles.lightbox__arrow} ${styles['lightbox__arrow--prev']}`}
              onClick={prev}
              aria-label="Previous photo"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button
              type="button"
              className={`${styles.lightbox__arrow} ${styles['lightbox__arrow--next']}`}
              onClick={next}
              aria-label="Next photo"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// ─── GalleryPublicViewer ──────────────────────────────────────────────────────

interface GalleryPublicViewerProps {
  galleryId: string;
}

const GalleryPublicViewer = ({ galleryId }: GalleryPublicViewerProps): React.ReactElement => {
  const { gallery, loading } = useGallery(galleryId);
  const { recordGalleryView } = useRecordGalleryView();
  const searchParams = useSearchParams();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Fire attribution once when gallery loads (non-blocking, swallows errors)
  useEffect(() => {
    if (!gallery?._id) return;
    const sourceType = searchParams.get('sourceType') ?? 'external';
    const ref = searchParams.get('ref') ?? undefined;
    void recordGalleryView({ galleryId: gallery._id, sourceType, ref });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gallery?._id]);

  const photos = gallery?.photos ?? [];

  // Loading skeleton
  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.header}>
          <div className={`${styles.skeleton} ${styles['skeleton--title']}`} />
          <div className={`${styles.skeleton} ${styles['skeleton--meta']}`} />
        </div>
        <div className={styles.grid}>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className={`${styles.skeleton} ${styles['skeleton--photo']}`} />
          ))}
        </div>
      </div>
    );
  }

  // Not found or unpublished
  if (!gallery || !gallery.isPublished) {
    return (
      <div className={styles.page}>
        <div className={styles.unavailable}>
          <FontAwesomeIcon icon={faImages} className={styles.unavailable__icon} aria-hidden="true" />
          <p className={styles.unavailable__text}>This gallery is not available</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* ── Gallery header ─────────────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.header__inner}>
          <h1 className={styles.header__name}>{gallery.name}</h1>
          <span className={styles.header__count} aria-label={`${photos.length} photos`}>
            {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
          </span>
        </div>
        {gallery.description && (
          <p className={styles.header__description}>{gallery.description}</p>
        )}
      </header>

      {/* ── Photo grid (CSS columns masonry) ───────────────────────────────── */}
      {photos.length === 0 ? (
        <div className={styles.empty}>
          <FontAwesomeIcon icon={faImages} className={styles.empty__icon} aria-hidden="true" />
          <p className={styles.empty__text}>No photos yet</p>
        </div>
      ) : (
        <div className={styles.grid} role="list" aria-label={`${photos.length} photos`}>
          {photos.map((photo, index) => (
            <button
              key={photo._id}
              type="button"
              role="listitem"
              className={styles.grid__item}
              onClick={() => setLightboxIndex(index)}
              aria-label={photo.caption ?? `View photo ${index + 1}`}
            >
              <img
                src={photo.url}
                alt={photo.caption ?? ''}
                className={styles.grid__img}
                loading="lazy"
                draggable={false}
              />
              {(photo.caption ?? photo.tags?.length) && (
                <div className={styles.grid__overlay}>
                  {photo.caption && (
                    <span className={styles.grid__caption}>{photo.caption}</span>
                  )}
                  {photo.tags && photo.tags.length > 0 && (
                    <div className={styles.grid__tags}>
                      {photo.tags.map((tag) => (
                        <span key={tag} className={styles.grid__tag}>{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* ── Lightbox ───────────────────────────────────────────────────────── */}
      {lightboxIndex !== null &&
        createPortal(
          <Lightbox
            photos={photos}
            activeIndex={lightboxIndex}
            onIndexChange={setLightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />,
          document.body,
        )}
    </div>
  );
};

export default GalleryPublicViewer;
