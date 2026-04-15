'use client';
import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { usePanel } from 'context/Panel.context';
import routes from 'routes';
import type { Gallery } from 'types/album.types';
import styles from './StreamGalleryCard.module.scss';

interface StreamGalleryCardProps {
  gallery: Gallery;
  /** Optional resolved cover photo URL — provided when available from album query */
  coverPhotoUrl?: string;
}

const StreamGalleryCard = ({
  gallery,
  coverPhotoUrl,
}: StreamGalleryCardProps): React.ReactElement => {
  const router = useRouter();
  const params = useParams<{ tenant: string; space: string; room: string }>();
  const { openPanel } = usePanel();

  const handleViewGallery = (): void => {
    // Open right panel and navigate to album route with gallery pre-selected
    openPanel('right');
    router.push(
      `/${params.tenant}/${params.space}/${params.room}/${routes.library.album}?gallery=${gallery._id}`,
    );
  };

  return (
    <div className={styles.card}>
      <div className={styles.card__left}>
        {/* Cover photo or gradient placeholder */}
        <div className={styles.card__cover} aria-hidden="true">
          {coverPhotoUrl ? (
            <img
              src={coverPhotoUrl}
              alt=""
              className={styles.card__coverImg}
              loading="lazy"
            />
          ) : (
            <div className={styles.card__coverPlaceholder}>
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>

        <div className={styles.card__text}>
          <h3 className={styles.card__label}>Gallery</h3>
          <p className={styles.card__name}>{gallery.name}</p>
          {gallery.description && (
            <p className={styles.card__desc}>{gallery.description}</p>
          )}
        </div>
      </div>

      <div className={styles.card__right}>
        <span className={styles.card__count} aria-label={`${gallery.photoIds.length} photos`}>
          {gallery.photoIds.length} {gallery.photoIds.length === 1 ? 'photo' : 'photos'}
        </span>
        <button
          type="button"
          className={styles.card__viewBtn}
          onClick={handleViewGallery}
          aria-label={`View gallery: ${gallery.name}`}
        >
          View Gallery
        </button>
      </div>
    </div>
  );
};

export default StreamGalleryCard;
