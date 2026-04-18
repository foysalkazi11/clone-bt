'use client';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/pro-regular-svg-icons';
import { useCreateGallery } from 'hooks/api/useGallery';
import type { Gallery } from 'types/album.types';
import styles from './GalleryCreateDialog.module.scss';

interface GalleryCreateDialogProps {
  spaceId: string;
  tenantId: string;
  onSave: (gallery: Gallery) => void;
  onClose: () => void;
}

const GalleryCreateDialog = ({
  spaceId,
  tenantId,
  onSave,
  onClose,
}: GalleryCreateDialogProps): React.ReactElement => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [nameError, setNameError] = useState('');
  const { createGallery, loading } = useCreateGallery();

  const handleSave = async (): Promise<void> => {
    if (!name.trim()) {
      setNameError('Gallery name is required');
      return;
    }
    setNameError('');
    const gallery = await createGallery({
      spaceId,
      tenantId,
      name: name.trim(),
      description: description.trim() || undefined,
    });
    if (gallery) onSave(gallery);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Create gallery">
        <div className={styles.header}>
          <h2 className={styles.header__title}>New Gallery</h2>
          <button type="button" className={styles.header__close} onClick={onClose} aria-label="Close">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className={styles.body}>
          <div className={styles.field}>
            <label htmlFor="gc-name" className={styles.field__label}>Gallery name</label>
            <input
              id="gc-name"
              type="text"
              className={`${styles.field__input} ${nameError ? styles['field__input--error'] : ''}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') void handleSave(); }}
              placeholder="e.g. Family Reunion 2026"
              maxLength={80}
              autoFocus
              aria-required="true"
            />
            {nameError && <p className={styles.field__error} role="alert">{nameError}</p>}
          </div>

          <div className={styles.field}>
            <label htmlFor="gc-desc" className={styles.field__label}>
              Description <span className={styles.field__optional}>(optional)</span>
            </label>
            <textarea
              id="gc-desc"
              className={styles.field__textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this gallery..."
              rows={2}
              maxLength={300}
            />
          </div>
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.footer__cancel} onClick={onClose} disabled={loading}>
            Cancel
          </button>
          <button
            type="button"
            className={styles.footer__save}
            onClick={() => void handleSave()}
            disabled={loading || !name.trim()}
            aria-busy={loading}
          >
            {loading ? 'Creating...' : 'Create Gallery'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GalleryCreateDialog;
