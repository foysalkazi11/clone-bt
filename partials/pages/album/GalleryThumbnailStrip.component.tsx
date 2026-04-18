'use client';
import React, { useEffect, useRef } from 'react';
import type { Photo } from 'types/album.types';
import styles from './GalleryThumbnailStrip.module.scss';

export interface GalleryThumbnailStripProps {
  photos: Photo[];
  activeIndex: number;
  onThumbnailClick: (index: number) => void;
}

const GalleryThumbnailStrip = ({
  photos,
  activeIndex,
  onThumbnailClick,
}: GalleryThumbnailStripProps): React.ReactElement => {
  const stripRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  // Auto-scroll active thumbnail into view whenever activeIndex changes
  useEffect(() => {
    activeRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  }, [activeIndex]);

  return (
    <div
      className={styles.strip}
      ref={stripRef}
      role="listbox"
      aria-label="Photo thumbnails"
      aria-orientation="vertical"
    >
      {photos.map((photo, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={photo._id}
            ref={isActive ? activeRef : undefined}
            type="button"
            className={`${styles.thumb} ${isActive ? styles['thumb--active'] : ''}`}
            onClick={() => onThumbnailClick(index)}
            aria-selected={isActive}
            aria-label={photo.caption ?? `Photo ${index + 1}`}
            role="option"
          >
            <img
              src={photo.url}
              alt={photo.caption ?? `Photo ${index + 1}`}
              className={styles.thumb__img}
              loading="lazy"
              draggable={false}
            />
            {isActive && (
              <span className={styles.thumb__activeBorder} aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default GalleryThumbnailStrip;
