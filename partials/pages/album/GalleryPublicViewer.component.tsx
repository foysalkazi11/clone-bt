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
  faPlay,
} from '@fortawesome/pro-regular-svg-icons';
import { useGallery, useRecordGalleryView } from 'hooks/api/useGallery';
import type { Photo } from 'types/album.types';
import MediaRenderer from './MediaRenderer.component';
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

        <MediaRenderer
          key={photo._id}
          photo={photo}
          className={styles.lightbox__image}
          alt={photo.caption ?? `Photo ${activeIndex + 1}`}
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

      </div>

      {/* Arrows outside the content box — position never depends on image size */}
      {total > 1 && (
        <>
          <button
            type="button"
            className={`${styles.lightbox__arrow} ${styles['lightbox__arrow--prev']}`}
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button
            type="button"
            className={`${styles.lightbox__arrow} ${styles['lightbox__arrow--next']}`}
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </>
      )}
    </div>
  );
};

// ─── GalleryPublicViewer ──────────────────────────────────────────────────────

interface GalleryPublicViewerProps {
  galleryId: string;
  autoplay?: boolean;
  batchSize?: number;   // photos shown per batch (grid/masonry rotation)
  intervalMs?: number;  // rotation interval in ms
}

const GalleryPublicViewer = ({
  galleryId,
  autoplay = false,
  batchSize = 6,
  intervalMs = 5000,
}: GalleryPublicViewerProps): React.ReactElement => {
  const { gallery, loading } = useGallery(galleryId);
  const { recordGalleryView } = useRecordGalleryView();
  const searchParams = useSearchParams();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [batchIndex, setBatchIndex] = useState(0);

  // Fire attribution once when gallery loads (non-blocking, swallows errors)
  useEffect(() => {
    if (!gallery?._id) return;
    const sourceType = searchParams.get('sourceType') ?? 'external';
    const ref = searchParams.get('ref') ?? undefined;
    void recordGalleryView({ galleryId: gallery._id, sourceType, ref });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gallery?._id]);

  const photos = gallery?.photos ?? [];
  const totalBatches = Math.ceil(photos.length / batchSize);

  // Batch rotation — cycles through batchSize groups continuously
  useEffect(() => {
    if (!autoplay || totalBatches <= 1) return;
    const id = setInterval(() => {
      setBatchIndex((prev) => (prev + 1) % totalBatches);
    }, intervalMs);
    return () => clearInterval(id);
  }, [autoplay, totalBatches, intervalMs]);

  // Reset batch on new gallery load
  useEffect(() => { setBatchIndex(0); }, [galleryId]);

  const visiblePhotos = autoplay && totalBatches > 1
    ? photos.slice(batchIndex * batchSize, (batchIndex + 1) * batchSize)
    : photos;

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
        <div
          key={batchIndex}
          className={`${styles.grid} ${autoplay ? styles['grid--batch'] : ''}`}
          role="list"
          aria-label={`${photos.length} photos`}
        >
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo._id}
              type="button"
              role="listitem"
              className={styles.grid__item}
              onClick={() => setLightboxIndex(batchIndex * batchSize + index)}
              aria-label={photo.caption ?? (photo.mediaType === 'video' ? `Play video ${index + 1}` : `View photo ${index + 1}`)}
            >
              <MediaRenderer
                photo={photo}
                className={styles.grid__img}
                alt={photo.caption ?? ''}
                thumbnailMode
                draggable={false}
              />
              {photo.mediaType === 'video' && (
                <div className={styles.grid__playBadge} aria-hidden="true">
                  <FontAwesomeIcon icon={faPlay} />
                </div>
              )}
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

      {/* ── Batch indicator dots ────────────────────────────────────────────── */}
      {autoplay && totalBatches > 1 && (
        <div className={styles.batchDots} aria-label={`Batch ${batchIndex + 1} of ${totalBatches}`}>
          {Array.from({ length: totalBatches }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.batchDots__dot} ${i === batchIndex ? styles['batchDots__dot--active'] : ''}`}
              onClick={() => setBatchIndex(i)}
              aria-label={`Go to batch ${i + 1}`}
            />
          ))}
        </div>
      )}

      {/* ── Lightbox — always uses full photos array ────────────────────────── */}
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
