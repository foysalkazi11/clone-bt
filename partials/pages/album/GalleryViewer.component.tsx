'use client';
import React, { useEffect, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChevronLeft,
  faChevronRight,
  faXmark,
} from '@fortawesome/pro-regular-svg-icons';
import type { Photo } from 'types/album.types';
import styles from './GalleryViewer.module.scss';

export interface GalleryViewerProps {
  photos: Photo[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const GalleryViewer = ({
  photos,
  activeIndex,
  onIndexChange,
  onClose,
}: GalleryViewerProps): React.ReactElement => {
  const total = photos.length;
  const activePhoto = photos[activeIndex] ?? null;

  const goPrev = useCallback((): void => {
    if (activeIndex > 0) onIndexChange(activeIndex - 1);
  }, [activeIndex, onIndexChange]);

  const goNext = useCallback((): void => {
    if (activeIndex < total - 1) onIndexChange(activeIndex + 1);
  }, [activeIndex, total, onIndexChange]);

  // Keyboard navigation — active while viewer is mounted
  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
      if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [goPrev, goNext, onClose]);

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < total - 1;

  return (
    <div className={styles.viewer} role="dialog" aria-modal="true" aria-label="Photo viewer">
      {/* Top bar */}
      <div className={styles.topBar}>
        <span className={styles.counter} aria-live="polite" aria-atomic="true">
          {activeIndex + 1} / {total}
        </span>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close viewer"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>

      {/* Photo stage */}
      <div className={styles.stage}>
        {/* Previous arrow */}
        <button
          type="button"
          className={`${styles.arrow} ${styles['arrow--left']} ${!hasPrev ? styles['arrow--disabled'] : ''}`}
          onClick={goPrev}
          disabled={!hasPrev}
          aria-label="Previous photo"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        {/* Active photo */}
        <div className={styles.photoWrap}>
          {activePhoto && (
            <img
              key={activePhoto._id}
              src={activePhoto.url}
              alt={activePhoto.caption ?? `Photo ${activeIndex + 1}`}
              className={styles.photo}
              draggable={false}
            />
          )}
        </div>

        {/* Next arrow */}
        <button
          type="button"
          className={`${styles.arrow} ${styles['arrow--right']} ${!hasNext ? styles['arrow--disabled'] : ''}`}
          onClick={goNext}
          disabled={!hasNext}
          aria-label="Next photo"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>

      {/* Caption */}
      {activePhoto?.caption && (
        <div className={styles.caption} aria-live="polite">
          <p className={styles.caption__text}>{activePhoto.caption}</p>
        </div>
      )}
    </div>
  );
};

export default GalleryViewer;
