'use client';
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faStar, faGlobe, faLock } from '@fortawesome/pro-regular-svg-icons';
import { faStar as faStarSolid } from '@fortawesome/pro-solid-svg-icons';
import { useCreateGallery, useUpdateGallery, usePublishGallery } from 'hooks/api/useGallery';
import type { Gallery, Photo } from 'types/album.types';
import styles from './GalleryEditor.module.scss';

interface GalleryEditorProps {
  spaceId: string;
  tenantId: string;
  albumPhotos: Photo[];
  existingGallery?: Gallery | null;
  onSave: (gallery: Gallery) => void;
  onClose: () => void;
}

const GalleryEditor = ({
  spaceId,
  tenantId,
  albumPhotos,
  existingGallery,
  onSave,
  onClose,
}: GalleryEditorProps): React.ReactElement => {
  const { createGallery, loading: creating } = useCreateGallery();
  const { updateGallery, loading: updating } = useUpdateGallery();
  const { publishGallery, loading: publishing } = usePublishGallery();

  const isEditing = !!existingGallery;
  const isSaving = creating || updating || publishing;

  const [name, setName] = useState(existingGallery?.name ?? '');
  const [description, setDescription] = useState(existingGallery?.description ?? '');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(existingGallery?.photoIds ?? []),
  );
  const [coverPhotoId, setCoverPhotoId] = useState<string | undefined>(
    existingGallery?.coverPhotoId,
  );
  const [isPublished, setIsPublished] = useState(existingGallery?.isPublished ?? false);
  const [nameError, setNameError] = useState('');

  // Reset cover when deselected
  useEffect(() => {
    if (coverPhotoId && !selectedIds.has(coverPhotoId)) {
      setCoverPhotoId(undefined);
    }
  }, [selectedIds, coverPhotoId]);

  const togglePhoto = (photoId: string): void => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(photoId)) {
        next.delete(photoId);
      } else {
        next.add(photoId);
      }
      return next;
    });
  };

  const handleSave = async (): Promise<void> => {
    if (!name.trim()) {
      setNameError('Gallery name is required');
      return;
    }
    setNameError('');

    const photoIds = Array.from(selectedIds);

    let gallery: Gallery | null = null;

    if (isEditing && existingGallery) {
      gallery = await updateGallery(existingGallery._id, {
        name: name.trim(),
        description: description.trim() || undefined,
        photoIds,
        coverPhotoId,
      });
      if (gallery && gallery.isPublished !== isPublished) {
        gallery = await publishGallery(existingGallery._id, isPublished);
      }
    } else {
      gallery = await createGallery({
        spaceId,
        tenantId,
        name: name.trim(),
        description: description.trim() || undefined,
        photoIds,
        coverPhotoId,
      });
      if (gallery && isPublished) {
        gallery = await publishGallery(gallery._id, true);
      }
    }

    if (gallery) onSave(gallery);
  };

  return (
    <div className={styles.editor} role="dialog" aria-modal="true" aria-label={isEditing ? 'Edit gallery' : 'Create gallery'}>
      <div className={styles.header}>
        <h2 className={styles.header__title}>{isEditing ? 'Edit Gallery' : 'New Gallery'}</h2>
        <button type="button" className={styles.header__close} onClick={onClose} aria-label="Close">
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>

      <div className={styles.body}>
        {/* Name */}
        <div className={styles.field}>
          <label htmlFor="gallery-name" className={styles.field__label}>Name</label>
          <input
            id="gallery-name"
            type="text"
            className={`${styles.field__input} ${nameError ? styles['field__input--error'] : ''}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Family Reunion 2026"
            maxLength={80}
            aria-required="true"
            aria-describedby={nameError ? 'gallery-name-error' : undefined}
          />
          {nameError && <p id="gallery-name-error" className={styles.field__error} role="alert">{nameError}</p>}
        </div>

        {/* Description */}
        <div className={styles.field}>
          <label htmlFor="gallery-desc" className={styles.field__label}>
            Description <span className={styles.field__optional}>(optional)</span>
          </label>
          <textarea
            id="gallery-desc"
            className={styles.field__textarea}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe this gallery..."
            rows={2}
            maxLength={300}
          />
        </div>

        {/* Publish toggle */}
        <div className={styles.publishRow}>
          <div className={styles.publishRow__text}>
            <FontAwesomeIcon icon={isPublished ? faGlobe : faLock} className={styles.publishRow__icon} aria-hidden="true" />
            <div>
              <p className={styles.publishRow__label}>
                {isPublished ? 'Published' : 'Draft'}
              </p>
              <p className={styles.publishRow__sub}>
                {isPublished
                  ? 'Shareable as rich link, pinnable to stream'
                  : 'Only visible to space admins'}
              </p>
            </div>
          </div>
          <button
            type="button"
            className={`${styles.toggle} ${isPublished ? styles['toggle--on'] : ''}`}
            onClick={() => setIsPublished((prev) => !prev)}
            aria-pressed={isPublished}
            aria-label={isPublished ? 'Unpublish gallery' : 'Publish gallery'}
            role="switch"
          >
            <span className={styles.toggle__thumb} />
          </button>
        </div>

        {/* Photo picker */}
        <div className={styles.section}>
          <p className={styles.section__label}>
            Select Photos
            <span className={styles.section__count}>{selectedIds.size} selected</span>
          </p>
          {albumPhotos.length === 0 ? (
            <p className={styles.noPhotos}>Upload photos to the album first</p>
          ) : (
            <div className={styles.picker}>
              {albumPhotos.map((photo) => {
                const isSelected = selectedIds.has(photo._id);
                const isCover = coverPhotoId === photo._id;
                return (
                  <div key={photo._id} className={styles.pickerItem}>
                    <button
                      type="button"
                      className={`${styles.pickerItem__thumb} ${isSelected ? styles['pickerItem__thumb--selected'] : ''}`}
                      onClick={() => togglePhoto(photo._id)}
                      aria-pressed={isSelected}
                      aria-label={photo.caption ?? `Photo — ${isSelected ? 'deselect' : 'select'}`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption ?? 'Album photo'}
                        className={styles.pickerItem__img}
                        loading="lazy"
                      />
                      {isSelected && (
                        <span className={styles.pickerItem__check} aria-hidden="true">✓</span>
                      )}
                    </button>

                    {/* Cover photo selector — visible when photo is selected */}
                    {isSelected && (
                      <button
                        type="button"
                        className={`${styles.pickerItem__cover} ${isCover ? styles['pickerItem__cover--active'] : ''}`}
                        onClick={() => setCoverPhotoId(isCover ? undefined : photo._id)}
                        aria-pressed={isCover}
                        aria-label={isCover ? 'Remove as cover photo' : 'Set as cover photo'}
                        title={isCover ? 'Cover photo' : 'Set as cover'}
                      >
                        <FontAwesomeIcon icon={isCover ? faStarSolid : faStar} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className={styles.footer}>
        <button
          type="button"
          className={styles.footer__cancel}
          onClick={onClose}
          disabled={isSaving}
        >
          Cancel
        </button>
        <button
          type="button"
          className={styles.footer__save}
          onClick={() => void handleSave()}
          disabled={isSaving || selectedIds.size === 0}
          aria-busy={isSaving}
        >
          {isSaving ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Gallery'}
        </button>
      </div>
    </div>
  );
};

export default GalleryEditor;
