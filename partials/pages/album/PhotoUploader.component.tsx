'use client';
import React, { useCallback, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudArrowUp, faSpinner } from '@fortawesome/pro-regular-svg-icons';
import { useAddPhotos } from 'hooks/api/useAlbum';
import { useAddPhotosToGallery } from 'hooks/api/useGallery';
import { useSpace } from 'context/Space.context';
import { useUser } from 'context/Auth.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { RoleAccessEnum } from '@type/graphql';
import styles from './PhotoUploader.module.scss';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_FILES = 20;

interface PhotoUploaderProps {
  onUploadComplete: () => void;
  /** When set, uploads go to this gallery instead of the main album */
  galleryId?: string;
}

const PhotoUploader = ({ onUploadComplete, galleryId }: PhotoUploaderProps): React.ReactElement | null => {
  const { id: spaceId, tenant: tenantId } = useSpace();
  const user = useUser();
  const { currentSettingAccess } = useUserRoleAccess();
  const { addPhotos, loading: albumLoading } = useAddPhotos();
  const { addPhotosToGallery, loading: galleryLoading } = useAddPhotosToGallery();
  const loading = galleryId ? galleryLoading : albumLoading;

  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // TODO: Replace with participantAccess.addingToAlbum check when backend ships the field
  const canUpload = currentSettingAccess?.root !== RoleAccessEnum.Na;

  const handleFiles = useCallback(async (files: FileList | File[]): Promise<void> => {
    const fileArray = Array.from(files);
    setError(null);

    const valid = fileArray.filter((f) => ACCEPTED_TYPES.includes(f.type));
    if (valid.length === 0) {
      setError('Please select image files (JPEG, PNG, WebP, or GIF)');
      return;
    }
    if (valid.length > MAX_FILES) {
      setError(`Upload up to ${MAX_FILES} photos at a time`);
      return;
    }

    try {
      if (galleryId) {
        await addPhotosToGallery({ galleryId, spaceId, tenantId, uploadedBy: user.id ?? '', files: valid });
      } else {
        await addPhotos({ spaceId, tenantId, uploadedBy: user.id ?? '', files: valid });
      }
      onUploadComplete();
    } catch {
      setError('Upload failed — please try again');
    }
  }, [addPhotos, spaceId, tenantId, user.id, onUploadComplete]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      void handleFiles(e.dataTransfer.files);
    }
  }, [handleFiles]);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>): void => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (): void => setIsDragging(false);

  if (!canUpload) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files && e.target.files.length > 0) {
      void handleFiles(e.target.files);
      // Reset input so same files can be re-selected
      e.target.value = '';
    }
  };

  return (
    <div className={styles.uploader}>
      <div
        className={`${styles.dropzone} ${isDragging ? styles['dropzone--active'] : ''} ${loading ? styles['dropzone--loading'] : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !loading && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        aria-label="Upload photos — click or drag and drop"
        aria-busy={loading}
        aria-disabled={loading}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED_TYPES.join(',')}
          onChange={handleInputChange}
          className={styles.input}
          aria-hidden="true"
          tabIndex={-1}
        />

        {loading ? (
          <>
            <FontAwesomeIcon icon={faSpinner} className={`${styles.icon} ${styles['icon--spin']}`} aria-hidden="true" />
            <p className={styles.label}>Uploading...</p>
          </>
        ) : (
          <>
            <FontAwesomeIcon icon={faCloudArrowUp} className={styles.icon} aria-hidden="true" />
            <p className={styles.label}>Drop photos here</p>
            <p className={styles.sub}>or click to select</p>
            <p className={styles.hint}>JPEG · PNG · WebP · GIF · up to {MAX_FILES} at a time</p>
          </>
        )}
      </div>

      {error && (
        <p className={styles.error} role="alert">{error}</p>
      )}
    </div>
  );
};

export default PhotoUploader;
