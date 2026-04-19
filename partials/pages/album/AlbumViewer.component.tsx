'use client';
import React, { useEffect, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faImages, faXmark } from '@fortawesome/pro-regular-svg-icons';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useSpace } from 'context/Space.context';
import { useSpaceAlbum } from 'hooks/api/useAlbum';
import { useGallery } from 'hooks/api/useGallery';
import type { Photo } from 'types/album.types';
import { albumViewerStore } from './albumViewerStore';
import MediaRenderer from './MediaRenderer.component';
import styles from './AlbumViewer.module.scss';

// ─── AlbumViewer ──────────────────────────────────────────────────────────────
//
// Center-panel photo viewer. Reads ?photo=photoId and ?gallery=galleryId from the URL.
// Only mounts when AlbumPanel sets ?photo (user clicked a thumbnail).
// Close clears ?photo / ?gallery → center returns to stream, right panel stays open.

const AlbumViewer = (): React.ReactElement | null => {
  const { id: spaceId } = useSpace();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const galleryId = searchParams.get('gallery') ?? '';
  const photoId = searchParams.get('photo') ?? '';

  // Fetch data — Apollo cache shared with AlbumPanel (right panel)
  const { album, loading: albumLoading } = useSpaceAlbum(spaceId);
  const { gallery, loading: galleryLoading } = useGallery(galleryId);

  const loading = galleryId ? galleryLoading : albumLoading;

  const photos: Photo[] = galleryId
    ? (gallery?.photos ?? [])
    : (album?.photos ?? []);

  const selectedIndex = Math.max(0, photos.findIndex((p) => p._id === photoId));

  const title = galleryId ? (gallery?.name ?? 'Gallery') : 'Photos';

  // Close: signal store (triggers ThreadView re-render) + clean URL params
  const handleClose = useCallback((): void => {
    albumViewerStore.close();
    router.replace(pathname);
  }, [router, pathname]);

  const navigateTo = useCallback((index: number): void => {
    const photo = photos[index];
    if (!photo) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set('photo', photo._id);
    router.replace(`${pathname}?${params.toString()}`);
  }, [photos, pathname, router, searchParams]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') { handleClose(); return; }
      if (e.key === 'ArrowLeft' && selectedIndex > 0) navigateTo(selectedIndex - 1);
      if (e.key === 'ArrowRight' && selectedIndex < photos.length - 1) navigateTo(selectedIndex + 1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedIndex, photos.length, navigateTo, handleClose]);

  const photo = photos[selectedIndex];

  // Loading skeleton
  if (loading) {
    return (
      <div className={styles.viewer}>
        <div className={styles.viewer__bar} />
        <div className={styles.viewer__display}>
          <div className={styles.skeleton} aria-hidden="true" />
        </div>
      </div>
    );
  }

  // Empty state
  if (photos.length === 0) {
    return (
      <div className={styles.viewer}>
        <div className={styles.viewer__bar}>
          <span className={styles.viewer__barTitle}>{title}</span>
          <button
            type="button"
            className={styles.viewer__barClose}
            onClick={handleClose}
            aria-label="Close viewer"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
        <div className={`${styles.viewer__display} ${styles['viewer__display--empty']}`}>
          <FontAwesomeIcon icon={faImages} className={styles.empty__icon} aria-hidden="true" />
          <p className={styles.empty__text}>
            {galleryId ? 'No photos in this gallery yet' : 'No photos yet'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.viewer}>
      {/* ── Top bar — title · close ─────────────────────────────────────── */}
      <div className={styles.viewer__bar}>
        <span className={styles.viewer__barTitle}>{title}</span>
        <button
          type="button"
          className={styles.viewer__barClose}
          onClick={handleClose}
          aria-label="Close viewer"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>

      {/* ── Photo / video display ──────────────────────────────────────── */}
      <div className={styles.viewer__display}>
        {photo && (
          <MediaRenderer
            key={photo._id}
            photo={photo}
            className={styles.viewer__img}
            alt={photo.caption ?? `Photo ${selectedIndex + 1}`}
          />
        )}

        {selectedIndex > 0 && (
          <button
            type="button"
            className={`${styles.viewer__nav} ${styles['viewer__nav--prev']}`}
            onClick={() => navigateTo(selectedIndex - 1)}
            aria-label="Previous photo"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
        )}

        {selectedIndex < photos.length - 1 && (
          <button
            type="button"
            className={`${styles.viewer__nav} ${styles['viewer__nav--next']}`}
            onClick={() => navigateTo(selectedIndex + 1)}
            aria-label="Next photo"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        )}
      </div>

      {/* ── Footer — counter + metadata ─────────────────────────────────── */}
      <div className={styles.viewer__footer}>
        <span className={styles.viewer__counter} aria-live="polite">
          {selectedIndex + 1} / {photos.length}
        </span>
        {photo?.caption && (
          <span className={styles.viewer__caption}>{photo.caption}</span>
        )}
        {photo?.description && (
          <p className={styles.viewer__description}>{photo.description}</p>
        )}
        {photo?.tags && photo.tags.length > 0 && (
          <div className={styles.viewer__tags} aria-label="Tags">
            {photo.tags.map((tag) => (
              <span key={tag} className={styles.viewer__tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlbumViewer;
