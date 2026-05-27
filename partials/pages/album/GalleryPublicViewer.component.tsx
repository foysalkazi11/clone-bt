'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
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

// ─── Mobile Carousel ──────────────────────────────────────────────────────────

interface MobileCarouselProps {
  photos: Photo[];
  autoplay: boolean;
  intervalMs: number;
  onPhotoTap: (index: number) => void;
}

const CAROUSEL_FADE_MS = 250;

const MobileCarousel = ({ photos, autoplay, intervalMs, onPhotoTap }: MobileCarouselProps): React.ReactElement => {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const indexRef = useRef(0);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const total = photos.length;

  const goTo = useCallback((next: number): void => {
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    setVisible(false);
    fadeTimerRef.current = setTimeout(() => {
      const clamped = ((next % total) + total) % total;
      indexRef.current = clamped;
      setCarouselIndex(clamped);
      setVisible(true);
    }, CAROUSEL_FADE_MS);
  }, [total]);

  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo]);
  const next = useCallback(() => goTo(indexRef.current + 1), [goTo]);

  useEffect(() => {
    if (!autoplay || total <= 1) return;
    const id = setInterval(() => goTo(indexRef.current + 1), intervalMs);
    return () => {
      clearInterval(id);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [autoplay, total, intervalMs, goTo]);

  useEffect(() => () => {
    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
  }, []);

  const handleTouchStart = (e: React.TouchEvent): void => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent): void => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= 50) {
      e.preventDefault();
      if (delta < 0) next(); else prev();
    }
    // Short tap — click event fires naturally and opens lightbox
  };

  const photo = photos[carouselIndex];
  if (!photo) return <></>;

  const showDots = total <= 12;

  return (
    <div className={styles.mobileCarousel}>
      <div
        className={`${styles.mobileCarousel__slide} ${!visible ? styles['mobileCarousel__slide--fading'] : ''}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={() => onPhotoTap(carouselIndex)}
        role="button"
        tabIndex={0}
        aria-label={photo.caption ?? `View photo ${carouselIndex + 1}`}
      >
        <MediaRenderer
          key={photo._id}
          photo={photo}
          className={styles.mobileCarousel__img}
          alt={photo.caption ?? ''}
          thumbnailMode
          draggable={false}
        />
        {photo.mediaType === 'video' && (
          <div className={styles.grid__playBadge} aria-hidden="true">
            <FontAwesomeIcon icon={faPlay} />
          </div>
        )}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            className={`${styles.mobileCarousel__arrow} ${styles['mobileCarousel__arrow--prev']}`}
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button
            type="button"
            className={`${styles.mobileCarousel__arrow} ${styles['mobileCarousel__arrow--next']}`}
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </>
      )}

      <div className={styles.mobileCarousel__footer}>
        {showDots ? (
          <div className={styles.mobileCarousel__dots}>
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.mobileCarousel__dot} ${i === carouselIndex ? styles['mobileCarousel__dot--active'] : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to photo ${i + 1}`}
              />
            ))}
          </div>
        ) : (
          <span className={styles.mobileCarousel__counter}>
            {carouselIndex + 1} / {total}
          </span>
        )}
      </div>
    </div>
  );
};

// ─── GalleryPublicViewer ──────────────────────────────────────────────────────

interface GalleryPublicViewerProps {
  galleryId: string;
  autoplay?: boolean;
  batchSize?: number;
  intervalMs?: number;
}

const FADE_MS = 400;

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
  const [batchVisible, setBatchVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!gallery?._id) return;
    const sourceType = searchParams.get('sourceType') ?? 'external';
    const ref = searchParams.get('ref') ?? undefined;
    void recordGalleryView({ galleryId: gallery._id, sourceType, ref });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gallery?._id]);

  useEffect(() => {
    const check = (): void => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const photos = gallery?.photos ?? [];
  const mobileLayout = gallery?.landingPageConfig?.mobileLayout ?? 'photo-wall';

  // On mobile photo-wall mode, cap batch at 4 (2×2 grid)
  const effectiveBatchSize = isMobile && mobileLayout === 'photo-wall'
    ? Math.min(batchSize, 4)
    : batchSize;

  const totalBatches = Math.ceil(photos.length / effectiveBatchSize);

  // Batch rotation — fade out → swap batch → fade in
  useEffect(() => {
    if (!autoplay || totalBatches <= 1) return;
    const id = setInterval(() => {
      setBatchVisible(false);
      fadeTimerRef.current = setTimeout(() => {
        setBatchIndex((prev) => (prev + 1) % totalBatches);
        setBatchVisible(true);
      }, FADE_MS);
    }, intervalMs);
    return () => {
      clearInterval(id);
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, [autoplay, totalBatches, intervalMs]);

  useEffect(() => { setBatchIndex(0); setBatchVisible(true); }, [galleryId]);

  const visiblePhotos = autoplay && totalBatches > 1
    ? photos.slice(batchIndex * effectiveBatchSize, (batchIndex + 1) * effectiveBatchSize)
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

  const showMobileCarousel = isMobile && mobileLayout === 'carousel';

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

      {/* ── Content area ────────────────────────────────────────────────────── */}
      {photos.length === 0 ? (
        <div className={styles.empty}>
          <FontAwesomeIcon icon={faImages} className={styles.empty__icon} aria-hidden="true" />
          <p className={styles.empty__text}>No photos yet</p>
        </div>
      ) : showMobileCarousel ? (
        /* ── Mobile carousel ──────────────────────────────────────────────── */
        <MobileCarousel
          photos={photos}
          autoplay={autoplay}
          intervalMs={intervalMs}
          onPhotoTap={(i) => setLightboxIndex(i)}
        />
      ) : (
        /* ── Photo grid (CSS columns masonry / photo-wall) ────────────────── */
        <>
          <div
            className={`${styles.grid} ${autoplay ? styles['grid--batch'] : ''} ${autoplay && !batchVisible ? styles['grid--fading'] : ''}`}
            role="list"
            aria-label={`${photos.length} photos`}
          >
            {visiblePhotos.map((photo, index) => (
              <button
                key={photo._id}
                type="button"
                role="listitem"
                className={styles.grid__item}
                onClick={() => setLightboxIndex(batchIndex * effectiveBatchSize + index)}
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

          {/* ── Batch indicator dots ──────────────────────────────────────── */}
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
        </>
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
