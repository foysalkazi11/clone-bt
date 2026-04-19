"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/pro-regular-svg-icons";
import { useGallery } from "hooks/api/useGallery";
import type { GalleryEventConfig } from "utils/eventConfig";
import type { Photo } from "types/album.types";
import MediaRenderer from "partials/pages/album/MediaRenderer.component";
import styles from "./EventGallery.module.scss";

interface EventGalleryProps {
  galleryConfig: GalleryEventConfig;
  spaceId: string;
}

// ── Lightbox overlay ──────────────────────────────────────────────────────────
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

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next, onClose]);

  const photo = photos[activeIndex];
  if (!photo) return <></>;

  return (
    <div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      onClick={onClose}
    >
      {/* Backdrop click closes; stop propagation inside content */}
      <div className={styles.lightbox__content} onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button
          type="button"
          className={styles.lightbox__close}
          onClick={onClose}
          aria-label="Close lightbox"
        >
          ✕
        </button>

        {/* Counter */}
        <div className={styles.lightbox__counter} aria-live="polite">
          {activeIndex + 1} / {total}
        </div>

        {/* Image / video */}
        <MediaRenderer
          key={photo._id}
          photo={photo}
          className={styles.lightbox__image}
          alt={photo.caption ?? `Photo ${activeIndex + 1}`}
          draggable={false}
        />

        {/* Caption */}
        {photo.caption && (
          <div className={styles.lightbox__caption}>{photo.caption}</div>
        )}
      </div>

      {/* Arrows outside content — fixed position regardless of image size */}
      {total > 1 && (
        <>
          <button
            type="button"
            className={`${styles.lightbox__arrow} ${styles["lightbox__arrow--prev"]}`}
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.lightbox__arrow} ${styles["lightbox__arrow--next"]}`}
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
};

// ── Carousel layout ───────────────────────────────────────────────────────────
interface CarouselProps {
  photos: Photo[];
  autoplay: boolean;
  speed: number;
  transition: GalleryEventConfig["transition"];
  onPhotoClick: (index: number) => void;
}

const Carousel = ({ photos, autoplay, speed, transition, onPhotoClick }: CarouselProps): React.ReactElement => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const prevRef = useRef(0);

  const goTo = useCallback((i: number): void => {
    if (animating) return;
    prevRef.current = activeIndex;
    setAnimating(true);
    setActiveIndex(i);
    setTimeout(() => setAnimating(false), 400);
  }, [activeIndex, animating]);

  // Autoplay
  useEffect(() => {
    if (!autoplay || photos.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % photos.length);
    }, speed);
    return () => clearInterval(timer);
  }, [autoplay, speed, photos.length]);

  const photo = photos[activeIndex];

  return (
    <div className={styles.carousel}>
      <div
        className={`${styles.carousel__stage} ${transition === "fade" ? styles["carousel__stage--fade"] : ""}`}
        key={activeIndex}
      >
        <button
          type="button"
          className={styles.carousel__photoBtn}
          onClick={() => onPhotoClick(activeIndex)}
          aria-label={photo?.caption ?? `View photo ${activeIndex + 1}`}
        >
          <img
            src={photo?.url}
            alt={photo?.caption ?? `Photo ${activeIndex + 1}`}
            className={styles.carousel__image}
            draggable={false}
          />
          {photo?.caption && (
            <div className={styles.carousel__caption}>{photo.caption}</div>
          )}
        </button>
      </div>

      {/* Dots */}
      {photos.length > 1 && (
        <div className={styles.carousel__dots} role="tablist" aria-label="Slide navigation">
          {photos.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === activeIndex}
              aria-label={`Go to slide ${i + 1}`}
              className={`${styles.carousel__dot} ${i === activeIndex ? styles["carousel__dot--active"] : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}

      {/* Arrows */}
      {photos.length > 1 && (
        <>
          <button
            type="button"
            className={`${styles.carousel__arrow} ${styles["carousel__arrow--prev"]}`}
            onClick={() => goTo((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.carousel__arrow} ${styles["carousel__arrow--next"]}`}
            onClick={() => goTo((activeIndex + 1) % photos.length)}
            aria-label="Next slide"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
};

// ── Main EventGallery component ───────────────────────────────────────────────
const EventGallery = ({ galleryConfig, spaceId }: EventGalleryProps): React.ReactElement | null => {
  const { gallery, loading } = useGallery(galleryConfig.galleryId);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [batchIndex, setBatchIndex] = useState(0);

  // Gallery owns its own photos — no album cross-reference needed
  const photos = gallery?.photos ?? [];
  const batchSize = galleryConfig.batchSize ?? 6;
  const totalBatches = Math.ceil(photos.length / batchSize);
  const isGrid = galleryConfig.layout !== "carousel";

  // Batch rotation for grid/masonry autoplay
  useEffect(() => {
    if (!galleryConfig.autoplay || !isGrid || totalBatches <= 1) return;
    const id = setInterval(() => {
      setBatchIndex((prev) => (prev + 1) % totalBatches);
    }, galleryConfig.speed);
    return () => clearInterval(id);
  }, [galleryConfig.autoplay, galleryConfig.speed, isGrid, totalBatches]);

  const visiblePhotos = isGrid && galleryConfig.autoplay && totalBatches > 1
    ? photos.slice(batchIndex * batchSize, (batchIndex + 1) * batchSize)
    : photos;

  if (loading) {
    return (
      <section className={styles.gallery}>
        <div className={styles.gallery__skeleton}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className={styles.gallery__skeletonItem} />
          ))}
        </div>
      </section>
    );
  }

  // Don't render section if no data (backend-blocked — returns empty silently)
  if (!gallery || photos.length === 0) return null;

  const openLightbox = (index: number): void => setLightboxIndex(index);
  const closeLightbox = (): void => setLightboxIndex(null);

  return (
    <section className={styles.gallery} aria-label={`Photo gallery: ${gallery.name}`}>
      <div className={styles.gallery__header}>
        <h2 className={styles.gallery__title}>{galleryConfig.displayTitle || gallery.name}</h2>
        {(galleryConfig.subtitle || gallery.description) && (
          <p className={styles.gallery__description}>
            {galleryConfig.subtitle || gallery.description}
          </p>
        )}
      </div>

      {/* Carousel layout */}
      {galleryConfig.layout === "carousel" ? (
        <Carousel
          photos={photos}
          autoplay={galleryConfig.autoplay}
          speed={galleryConfig.speed}
          transition={galleryConfig.transition}
          onPhotoClick={openLightbox}
        />
      ) : (
        /* Grid or Masonry layout */
        <>
          <div
            key={batchIndex}
            className={`${styles.gallery__grid} ${galleryConfig.autoplay && totalBatches > 1 ? styles['gallery__grid--batch'] : ''}`}
            data-layout={galleryConfig.layout}
            role="list"
            aria-label={`${photos.length} photos`}
          >
            {visiblePhotos.map((photo, index) => (
              <button
                key={photo._id}
                type="button"
                role="listitem"
                className={styles.gallery__thumb}
                onClick={() => openLightbox(batchIndex * batchSize + index)}
                aria-label={photo.caption ?? (photo.mediaType === 'video' ? `Play video ${index + 1}` : `View photo ${index + 1}`)}
              >
                <MediaRenderer
                  photo={photo}
                  className={styles.gallery__thumbImg}
                  alt={photo.caption ?? `Photo ${index + 1}`}
                  thumbnailMode
                  draggable={false}
                />
                {photo.mediaType === 'video' && (
                  <div className={styles.gallery__playBadge} aria-hidden="true">
                    <FontAwesomeIcon icon={faPlay} />
                  </div>
                )}
                {photo.caption && (
                  <div className={styles.gallery__thumbOverlay}>
                    <span className={styles.gallery__thumbCaption}>{photo.caption}</span>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Batch indicator dots */}
          {galleryConfig.autoplay && totalBatches > 1 && (
            <div className={styles.gallery__batchDots} aria-label={`Batch ${batchIndex + 1} of ${totalBatches}`}>
              {Array.from({ length: totalBatches }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`${styles.gallery__batchDot} ${i === batchIndex ? styles['gallery__batchDot--active'] : ''}`}
                  onClick={() => setBatchIndex(i)}
                  aria-label={`Go to batch ${i + 1}`}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          photos={photos}
          activeIndex={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
};

export default EventGallery;
