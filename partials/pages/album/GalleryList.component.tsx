'use client';
import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faImages, faGlobe } from '@fortawesome/pro-regular-svg-icons';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { RoleAccessEnum } from '@type/graphql';
import { useSpaceGalleries } from 'hooks/api/useGallery';
import type { Gallery } from 'types/album.types';
import styles from './GalleryList.module.scss';

interface GalleryListProps {
  selectedGalleryId: string | null;
  onSelectGallery: (galleryId: string | null) => void;
  onNewGallery: () => void;
}

const GalleryList = ({
  selectedGalleryId,
  onSelectGallery,
  onNewGallery,
}: GalleryListProps): React.ReactElement => {
  const params = useParams() as { space: string };
  const { currentSettingAccess } = useUserRoleAccess();
  const isAdmin = currentSettingAccess?.root !== RoleAccessEnum.Na;
  const { galleries, loading } = useSpaceGalleries(params.space);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.header__label}>Galleries</span>
        {isAdmin && (
          <button
            type="button"
            className={styles.header__newBtn}
            onClick={onNewGallery}
            aria-label="Create new gallery"
          >
            <FontAwesomeIcon icon={faPlus} />
          </button>
        )}
      </div>

      {/* All Photos item */}
      <button
        type="button"
        className={`${styles.item} ${selectedGalleryId === null ? styles['item--active'] : ''}`}
        onClick={() => onSelectGallery(null)}
        aria-current={selectedGalleryId === null ? 'page' : undefined}
      >
        <span className={styles.item__iconWrap}>
          <FontAwesomeIcon icon={faImages} className={styles.item__icon} />
        </span>
        <span className={styles.item__name}>All Photos</span>
      </button>

      {loading && (
        <div className={styles.skeletons}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.skeleton} aria-hidden="true" />
          ))}
        </div>
      )}

      {!loading && galleries.length === 0 && (
        <p className={styles.empty}>No galleries yet</p>
      )}

      {!loading && galleries.map((gallery: Gallery) => (
        <button
          key={gallery._id}
          type="button"
          className={`${styles.item} ${selectedGalleryId === gallery._id ? styles['item--active'] : ''}`}
          onClick={() => onSelectGallery(gallery._id)}
          aria-current={selectedGalleryId === gallery._id ? 'page' : undefined}
        >
          {gallery.coverPhotoId ? (
            // Cover photo from album — resolved by parent when data is available
            <span className={`${styles.item__iconWrap} ${styles['item__iconWrap--cover']}`}>
              <FontAwesomeIcon icon={faImages} className={styles.item__icon} />
            </span>
          ) : (
            <span className={styles.item__iconWrap}>
              <FontAwesomeIcon icon={faImages} className={styles.item__icon} />
            </span>
          )}
          <span className={styles.item__name}>{gallery.name}</span>
          {gallery.isPublished && (
            <FontAwesomeIcon
              icon={faGlobe}
              className={styles.item__published}
              title="Published — visible in stream"
              aria-label="Published"
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default GalleryList;
