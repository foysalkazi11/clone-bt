'use client';
import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { usePanel } from 'context/Panel.context';
import routes from 'routes';
import type { Gallery } from 'types/album.types';
import styles from './StreamGalleryCard.module.scss';

interface StreamGalleryCardProps {
  gallery: Gallery;
}

const StreamGalleryCard = ({ gallery }: StreamGalleryCardProps): React.ReactElement => {
  const router = useRouter();
  const params = useParams<{ tenant: string; space: string; room: string }>();
  const { openPanel } = usePanel();

  const handleViewGallery = (): void => {
    openPanel('right');
    router.push(
      `/${params.tenant}/${params.space}/${params.room}/${routes.library.album}?gallery=${gallery._id}`,
    );
  };

  const stripUrls = (
    gallery.stripPhotoUrls?.length
      ? gallery.stripPhotoUrls
      : gallery.photos?.slice(0, 5).map((p) => p.url) ?? []
  ).filter(Boolean).slice(0, 5);

  return (
    <div
      className={styles.card}
      onClick={handleViewGallery}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleViewGallery(); }}
      aria-label={`View gallery: ${gallery.name}`}
    >
      {/* Image strip */}
      <div className={styles.card__strip}>
        {stripUrls.length > 0 ? (
          stripUrls.map((url, i) => (
            <div key={i} className={styles.card__stripSlot}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" className={styles.card__stripImg} loading="lazy" />
            </div>
          ))
        ) : (
          <div className={styles.card__stripPlaceholder} aria-hidden="true">
            <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className={styles.card__footer}>
        <span className={styles.card__name}>{gallery.name}</span>
        <span className={styles.card__count}>
          {gallery.photoCount} {gallery.photoCount === 1 ? 'photo' : 'photos'}
        </span>
      </div>
    </div>
  );
};

export default StreamGalleryCard;
