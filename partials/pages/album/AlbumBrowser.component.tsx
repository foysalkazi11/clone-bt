'use client';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay } from '@fortawesome/pro-regular-svg-icons';
import type { Photo } from 'types/album.types';
import type { AlbumBrowserLayout } from 'types/album.types';
import MediaRenderer from './MediaRenderer.component';
import styles from './AlbumBrowser.module.scss';

interface AlbumBrowserProps {
  photos: Photo[];
  loading: boolean;
  layout: AlbumBrowserLayout;
  onPhotoClick: (index: number) => void;
}

const SKELETON_COUNT = 12;

const AlbumBrowser = ({
  photos,
  loading,
  layout,
  onPhotoClick,
}: AlbumBrowserProps): React.ReactElement => {
  if (loading) {
    return (
      <div className={styles.grid} data-layout={layout} aria-busy="true" aria-label="Loading photos">
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div key={i} className={styles.skeleton} aria-hidden="true" />
        ))}
      </div>
    );
  }

  if (photos.length === 0) {
    return (
      <div className={styles.empty}>
        <svg width="48" height="48" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className={styles.empty__text}>No photos yet</p>
        <p className={styles.empty__sub}>Upload photos to get started</p>
      </div>
    );
  }

  return (
    <div className={styles.grid} data-layout={layout} role="list" aria-label="Photo album">
      {photos.map((photo, index) => (
        <button
          key={photo._id}
          type="button"
          className={styles.thumbnail}
          onClick={() => onPhotoClick(index)}
          aria-label={photo.caption ?? (photo.mediaType === 'video' ? `Video ${index + 1}` : `Photo ${index + 1}`)}
          role="listitem"
        >
          <MediaRenderer
            photo={photo}
            className={styles.thumbnail__img}
            alt={photo.caption ?? `Photo ${index + 1}`}
            thumbnailMode
          />
          {photo.mediaType === 'video' && (
            <div className={styles.thumbnail__play} aria-hidden="true">
              <FontAwesomeIcon icon={faPlay} />
            </div>
          )}
          {photo.caption && (
            <div className={styles.thumbnail__overlay}>
              <span className={styles.thumbnail__caption}>{photo.caption}</span>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

export default AlbumBrowser;
