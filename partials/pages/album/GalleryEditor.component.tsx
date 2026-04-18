'use client';
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faGlobe, faLock, faXmark } from '@fortawesome/pro-regular-svg-icons';
import { useUpdateGallery, usePublishGallery } from 'hooks/api/useGallery';
import type { Gallery, Photo } from 'types/album.types';
import styles from './GalleryEditor.module.scss';

interface GalleryEditorProps {
  albumPhotos: Photo[];
  existingGallery: Gallery;
  onSave: (gallery: Gallery) => void;
  onClose: () => void;
}

const GalleryEditor = ({
  albumPhotos,
  existingGallery,
  onSave,
  onClose,
}: GalleryEditorProps): React.ReactElement => {
  const { updateGallery, loading: updating } = useUpdateGallery();
  const { publishGallery, loading: publishing } = usePublishGallery();
  const isSaving = updating || publishing;

  // orderedIds tracks the gallery's photo sequence — additions go to the end
  const [orderedIds, setOrderedIds] = useState<string[]>(existingGallery.photos.map((p) => p._id));
  const [isPublished, setIsPublished] = useState(existingGallery.isPublished);

  const selectedSet = new Set(orderedIds);

  // Keep orderedIds in sync if existingGallery changes (e.g. refetch)
  useEffect(() => {
    setOrderedIds(existingGallery.photos.map((p) => p._id));
    setIsPublished(existingGallery.isPublished);
  }, [existingGallery._id]); // eslint-disable-line react-hooks/exhaustive-deps

  const togglePhoto = (photoId: string): void => {
    if (selectedSet.has(photoId)) {
      setOrderedIds((prev) => prev.filter((id) => id !== photoId));
    } else {
      setOrderedIds((prev) => [...prev, photoId]);
    }
  };

  const removeFromStrip = (photoId: string): void => {
    setOrderedIds((prev) => prev.filter((id) => id !== photoId));
  };

  const handleSave = async (): Promise<void> => {
    let gallery = await updateGallery(existingGallery._id, { name: existingGallery.name });
    if (gallery && gallery.isPublished !== isPublished) {
      gallery = await publishGallery(existingGallery._id, isPublished);
    }
    if (gallery) onSave(gallery);
  };

  return (
    <div className={styles.editor}>
      {/* Header */}
      <div className={styles.header}>
        <button type="button" className={styles.header__back} onClick={onClose} aria-label="Back to galleries">
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h2 className={styles.header__title} title={existingGallery.name}>
          {existingGallery.name}
        </h2>
        <button
          type="button"
          className={`${styles.header__publish} ${isPublished ? styles['header__publish--published'] : styles['header__publish--draft']}`}
          onClick={() => setIsPublished((p) => !p)}
          aria-pressed={isPublished}
        >
          <FontAwesomeIcon icon={isPublished ? faGlobe : faLock} />
          {isPublished ? 'Published' : 'Draft'}
        </button>
      </div>

      {/* Top — all photos, click to toggle */}
      <div className={styles.photoSection}>
        <p className={styles.hint}>Click to add or remove from gallery</p>
        {albumPhotos.length === 0 ? (
          <p className={styles.noPhotos}>No photos in album yet — upload photos first</p>
        ) : (
          <div className={styles.photoGrid}>
            {albumPhotos.map((photo) => {
              const isSelected = selectedSet.has(photo._id);
              return (
                <button
                  key={photo._id}
                  type="button"
                  className={`${styles.thumb} ${isSelected ? styles['thumb--selected'] : ''}`}
                  onClick={() => togglePhoto(photo._id)}
                  aria-pressed={isSelected}
                  aria-label={photo.caption ?? (isSelected ? 'Remove from gallery' : 'Add to gallery')}
                >
                  <img src={photo.url} alt={photo.caption ?? ''} loading="lazy" />
                  {isSelected && <span className={styles.check} aria-hidden="true">✓</span>}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom — ordered strip + actions */}
      <div className={styles.stripSection}>
        <div className={styles.stripHeader}>
          <span className={styles.stripHeader__label}>
            {orderedIds.length} {orderedIds.length === 1 ? 'photo' : 'photos'} in gallery
          </span>
        </div>

        {orderedIds.length === 0 ? (
          <p className={styles.stripEmpty}>Click photos above to add them</p>
        ) : (
          <div className={styles.strip}>
            {orderedIds.map((id) => {
              const photo = albumPhotos.find((p) => p._id === id);
              if (!photo) return null;
              return (
                <div key={id} className={styles.stripItem}>
                  <img src={photo.url} alt={photo.caption ?? ''} />
                  <button
                    type="button"
                    className={styles.stripItem__remove}
                    onClick={() => removeFromStrip(id)}
                    aria-label="Remove from gallery"
                  >
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className={styles.actions}>
          <button type="button" className={styles.actions__cancel} onClick={onClose} disabled={isSaving}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.actions__save}
            onClick={() => void handleSave()}
            disabled={isSaving}
            aria-busy={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Gallery'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GalleryEditor;
