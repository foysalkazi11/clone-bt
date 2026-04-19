'use client';
import React, { useCallback, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudArrowUp, faSpinner, faLink, faVideo } from '@fortawesome/pro-regular-svg-icons';
import { useAddPhotos, useAddVideoLink } from 'hooks/api/useAlbum';
import { useAddPhotosToGallery, useAddVideoLinkToGallery } from 'hooks/api/useGallery';
import { useSpace } from 'context/Space.context';
import { useUser } from 'context/Auth.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { RoleAccessEnum } from '@type/graphql';
import { parseVideoUrl } from 'utils/media/videoEmbed';
import styles from './PhotoUploader.module.scss';

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-msvideo'];
const ALL_ACCEPTED_TYPES = [...ACCEPTED_IMAGE_TYPES, ...ACCEPTED_VIDEO_TYPES];
const MAX_FILES = 20;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

interface PhotoUploaderProps {
  onUploadComplete: () => void;
  /** When set, uploads go to this gallery instead of the main album */
  galleryId?: string;
}

type Tab = 'upload' | 'link';

const PhotoUploader = ({ onUploadComplete, galleryId }: PhotoUploaderProps): React.ReactElement | null => {
  const { id: spaceId, tenant: tenantId } = useSpace();
  const user = useUser();
  const { currentSettingAccess } = useUserRoleAccess();
  const { addPhotos, loading: albumLoading } = useAddPhotos();
  const { addVideoLink: addVideoLinkToAlbum, loading: albumLinkLoading } = useAddVideoLink();
  const { addPhotosToGallery, loading: galleryLoading } = useAddPhotosToGallery();
  const { addVideoLink: addVideoLinkToGallery, loading: galleryLinkLoading } = useAddVideoLinkToGallery();

  const fileLoading = galleryId ? galleryLoading : albumLoading;
  const linkLoading = galleryId ? galleryLinkLoading : albumLinkLoading;
  const loading = fileLoading || linkLoading;

  const inputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>('upload');
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState('');

  // TODO: Replace with participantAccess.addingToAlbum check when backend ships the field
  const canUpload = currentSettingAccess?.root !== RoleAccessEnum.Na;

  const handleFiles = useCallback(async (files: FileList | File[]): Promise<void> => {
    const fileArray = Array.from(files);
    setError(null);

    const valid = fileArray.filter((f) => ALL_ACCEPTED_TYPES.includes(f.type));
    if (valid.length === 0) {
      setError('Please select image or video files (JPEG, PNG, WebP, GIF, MP4, WebM, MOV)');
      return;
    }
    if (valid.length > MAX_FILES) {
      setError(`Upload up to ${MAX_FILES} files at a time`);
      return;
    }

    const oversizedVideo = valid.find((f) => f.type.startsWith('video/') && f.size > MAX_VIDEO_BYTES);
    if (oversizedVideo) {
      setError(`Videos must be under 50 MB — "${oversizedVideo.name}" is too large`);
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
  }, [addPhotos, addPhotosToGallery, galleryId, spaceId, tenantId, user.id, onUploadComplete]);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files && e.target.files.length > 0) {
      void handleFiles(e.target.files);
      e.target.value = '';
    }
  };

  const handleLinkSubmit = useCallback(async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setError(null);
    const trimmed = videoUrl.trim();
    if (!trimmed) return;

    const parsed = parseVideoUrl(trimmed);
    if (!parsed) {
      setError('Paste a YouTube or Google Drive video link');
      return;
    }

    try {
      if (galleryId) {
        await addVideoLinkToGallery({ galleryId, spaceId, tenantId, uploadedBy: user.id ?? '', videoUrl: trimmed });
      } else {
        await addVideoLinkToAlbum({ spaceId, tenantId, uploadedBy: user.id ?? '', videoUrl: trimmed });
      }
      setVideoUrl('');
      onUploadComplete();
    } catch {
      setError('Failed to add video — please try again');
    }
  }, [videoUrl, galleryId, spaceId, tenantId, user.id, addVideoLinkToAlbum, addVideoLinkToGallery, onUploadComplete]);

  if (!canUpload) return null;

  return (
    <div className={styles.uploader}>
      {/* Tab bar */}
      <div className={styles.tabs} role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'upload'}
          className={`${styles.tab} ${activeTab === 'upload' ? styles['tab--active'] : ''}`}
          onClick={() => { setActiveTab('upload'); setError(null); }}
        >
          <FontAwesomeIcon icon={faCloudArrowUp} aria-hidden="true" />
          Upload
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'link'}
          className={`${styles.tab} ${activeTab === 'link' ? styles['tab--active'] : ''}`}
          onClick={() => { setActiveTab('link'); setError(null); }}
        >
          <FontAwesomeIcon icon={faVideo} aria-hidden="true" />
          Link Video
        </button>
      </div>

      {/* Upload tab */}
      {activeTab === 'upload' && (
        <div
          className={`${styles.dropzone} ${isDragging ? styles['dropzone--active'] : ''} ${fileLoading ? styles['dropzone--loading'] : ''}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !fileLoading && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
          aria-label="Upload photos or videos — click or drag and drop"
          aria-busy={fileLoading}
          aria-disabled={fileLoading}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ALL_ACCEPTED_TYPES.join(',')}
            onChange={handleInputChange}
            className={styles.input}
            aria-hidden="true"
            tabIndex={-1}
          />

          {fileLoading ? (
            <>
              <FontAwesomeIcon icon={faSpinner} className={`${styles.icon} ${styles['icon--spin']}`} aria-hidden="true" />
              <p className={styles.label}>Uploading...</p>
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faCloudArrowUp} className={styles.icon} aria-hidden="true" />
              <p className={styles.label}>Drop photos or videos here</p>
              <p className={styles.sub}>or click to select</p>
              <p className={styles.hint}>Photos: JPEG · PNG · WebP · GIF &nbsp;|&nbsp; Video: MP4 · WebM · MOV (max 50 MB)</p>
            </>
          )}
        </div>
      )}

      {/* Link video tab */}
      {activeTab === 'link' && (
        <form className={styles.linkForm} onSubmit={(e) => { void handleLinkSubmit(e); }}>
          <p className={styles.linkHint}>Paste a YouTube or Google Drive video link</p>
          <div className={styles.linkRow}>
            <FontAwesomeIcon icon={faLink} className={styles.linkIcon} aria-hidden="true" />
            <input
              type="url"
              className={styles.linkInput}
              placeholder="https://youtube.com/watch?v=... or drive.google.com/..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              disabled={linkLoading}
              aria-label="Video URL"
            />
            <button
              type="submit"
              className={styles.linkBtn}
              disabled={linkLoading || !videoUrl.trim()}
              aria-busy={linkLoading}
            >
              {linkLoading ? <FontAwesomeIcon icon={faSpinner} className={styles['icon--spin']} aria-hidden="true" /> : 'Add'}
            </button>
          </div>
        </form>
      )}

      {error && (
        <p className={styles.error} role="alert">{error}</p>
      )}
    </div>
  );
};

export default PhotoUploader;
