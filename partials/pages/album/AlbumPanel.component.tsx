'use client';
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faImages,
  faMagnifyingGlass,
  faPlus,
  faEllipsis,
  faEllipsisVertical,
  faChevronRight,
  faChevronLeft,
  faTrash,
  faArrowLeft,
  faXmark,
  faPenToSquare,
  faGlobe,
  faLock,
  faLink,
  faCheck,
} from '@fortawesome/pro-regular-svg-icons';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useSpace } from 'context/Space.context';
import { useFitContext } from 'context/Fit.context';
import { usePanel } from 'context/Panel.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { RoleAccessEnum } from '@type/graphql';
import { FEATURE_KEYS } from 'constants/featureKeys';
import { useSpaceAlbum, useDeletePhoto, useUpdatePhoto } from 'hooks/api/useAlbum';
import {
  useSpaceGalleries,
  useGallery,
  useDeleteGallery,
  useUpdateGallery,
  usePublishGallery,
  useAddAlbumPhotoToGallery,
  useAddGalleryPhotoToAlbum,
} from 'hooks/api/useGallery';
import type { Gallery, Photo } from 'types/album.types';
import { albumViewerStore } from './albumViewerStore';
import PhotoUploader from './PhotoUploader.component';
import GalleryCard from './GalleryCard.component';
import GalleryCreateDialog from './GalleryCreateDialog.component';
import MediaRenderer from './MediaRenderer.component';
import styles from './AlbumPanel.module.scss';

type AlbumTab = 'photos' | 'galleries';

// ─── PhotoEditPanel ───────────────────────────────────────────────────────────
//
// Inline panel overlay within the right panel. Slides over the grid when
// "Edit details" is clicked from the 3-dot menu.

interface PhotoEditPanelProps {
  photo: Photo;
  saving: boolean;
  onSave: (input: { caption: string; description: string; tags: string[] }) => void;
  onClose: () => void;
}

const PhotoEditPanel = ({ photo, saving, onSave, onClose }: PhotoEditPanelProps): React.ReactElement => {
  const [caption, setCaption] = React.useState(photo.caption ?? '');
  const [description, setDescription] = React.useState(photo.description ?? '');
  const [tagInput, setTagInput] = React.useState((photo.tags ?? []).join(', '));

  const parseTags = (raw: string): string[] =>
    raw.split(',').map((t) => t.trim()).filter(Boolean);

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    onSave({ caption, description, tags: parseTags(tagInput) });
  };

  return (
    <div className={styles.editPanel}>
      {/* Header */}
      <div className={styles.editPanel__header}>
        <button
          type="button"
          className={styles.header__back}
          onClick={onClose}
          aria-label="Cancel edit"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
        </button>
        <h2 className={styles.header__title}>Edit details</h2>
      </div>

      {/* Thumbnail */}
      <div className={styles.editPanel__thumb}>
        <MediaRenderer photo={photo} alt={caption || ''} thumbnailMode />
      </div>

      {/* Form */}
      <form className={styles.editPanel__form} onSubmit={handleSubmit}>
        <label className={styles.editPanel__label}>
          Caption
          <input
            type="text"
            className={styles.editPanel__input}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Short title or label"
            maxLength={120}
          />
        </label>

        <label className={styles.editPanel__label}>
          Description
          <textarea
            className={styles.editPanel__textarea}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add context or story about this photo"
            rows={3}
          />
        </label>

        <label className={styles.editPanel__label}>
          Tags
          <input
            type="text"
            className={styles.editPanel__input}
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            placeholder="nature, team, day1 (comma separated)"
          />
          {parseTags(tagInput).length > 0 && (
            <div className={styles.editPanel__tags}>
              {parseTags(tagInput).map((tag) => (
                <span key={tag} className={styles.editPanel__tag}>{tag}</span>
              ))}
            </div>
          )}
        </label>

        <div className={styles.editPanel__actions}>
          <button
            type="button"
            className={styles.actions__cancel}
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={styles.actions__save}
            disabled={saving}
            aria-busy={saving}
          >
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </form>
    </div>
  );
};

// ─── Fullscreen Lightbox ──────────────────────────────────────────────────────

interface LightboxProps {
  photos: Photo[];
  activeIndex: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
  videoAutoplay?: boolean;
  videoLoop?: boolean;
}

const Lightbox = ({ photos, activeIndex, onIndexChange, onClose, videoAutoplay, videoLoop }: LightboxProps): React.ReactElement => {
  const total = photos.length;
  const prev = useCallback(() => onIndexChange((activeIndex - 1 + total) % total), [activeIndex, total, onIndexChange]);
  const next = useCallback(() => onIndexChange((activeIndex + 1) % total), [activeIndex, total, onIndexChange]);

  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [prev, next, onClose]);

  const photo = photos[activeIndex];
  if (!photo) return <></>;

  return (
    <div
      className={styles.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      onClick={onClose}
    >
      <div className={styles.lightbox__content} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.lightbox__close}
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>

        <span className={styles.lightbox__counter} aria-live="polite">
          {activeIndex + 1} / {total}
        </span>

        <MediaRenderer
          key={photo._id}
          photo={photo}
          className={styles.lightbox__image}
          alt={photo.caption ?? `Photo ${activeIndex + 1}`}
          draggable={false}
          videoAutoplay={videoAutoplay}
          videoLoop={videoLoop}
        />

        {(photo.caption ?? photo.description ?? (photo.tags && photo.tags.length > 0)) && (
          <div className={styles.lightbox__footer}>
            {photo.caption && (
              <p className={styles.lightbox__caption}>{photo.caption}</p>
            )}
            {photo.description && (
              <p className={styles.lightbox__description}>{photo.description}</p>
            )}
            {photo.tags && photo.tags.length > 0 && (
              <div className={styles.lightbox__tags}>
                {photo.tags.map((tag) => (
                  <span key={tag} className={styles.lightbox__tag}>{tag}</span>
                ))}
              </div>
            )}
          </div>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              className={`${styles.lightbox__arrow} ${styles['lightbox__arrow--prev']}`}
              onClick={prev}
              aria-label="Previous photo"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <button
              type="button"
              className={`${styles.lightbox__arrow} ${styles['lightbox__arrow--next']}`}
              onClick={next}
              aria-label="Next photo"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// ─── AlbumPanel ───────────────────────────────────────────────────────────────
//
// Right-panel thumbnail grid. Navigates the center-panel AlbumViewer via URL params:
//   ?photo=photoId            — select a photo in the main album
//   ?gallery=galleryId        — enter a gallery
//   ?gallery=galleryId&photo=photoId — select a photo inside a gallery

const AlbumPanel = (): React.ReactElement | null => {
  const { id: spaceId, tenant: tenantId } = useSpace();
  const { getFeatureAccess, photoAlbumEnabled } = useFitContext();
  const { currentSettingAccess } = useUserRoleAccess();
  const { openPanel } = usePanel();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isAdmin = currentSettingAccess?.root !== RoleAccessEnum.Na;

  // Ensure right panel is open when this page mounts (handles direct URL navigation)
  useEffect(() => {
    openPanel('right');
  }, [openPanel]);

  // ── UI state ────────────────────────────────────────────────────────────────
  const [tab, setTab] = useState<AlbumTab>('photos');
  const [galleryContext, setGalleryContext] = useState<Gallery | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [addToMenuId, setAddToMenuId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null);
  const [galleryMenuOpen, setGalleryMenuOpen] = useState(false);
  const [galleryEditOpen, setGalleryEditOpen] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editAutoplay, setEditAutoplay] = useState(false);
  const [editLoop, setEditLoop] = useState(true);
  const [galleryCopied, setGalleryCopied] = useState(false);
  const clickTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const galleryMenuRef = useRef<HTMLDivElement>(null);

  // Close gallery header menu on outside click
  useEffect(() => {
    if (!galleryMenuOpen) return;
    const onMouseDown = (e: MouseEvent): void => {
      if (galleryMenuRef.current && !galleryMenuRef.current.contains(e.target as Node)) {
        setGalleryMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [galleryMenuOpen]);

  // ── Data ────────────────────────────────────────────────────────────────────
  const { album, loading: albumLoading, refetch: refetchAlbum } = useSpaceAlbum(spaceId);
  const { galleries, refetch: refetchGalleries } = useSpaceGalleries(spaceId);
  // Fetch full gallery photos when drilled in (Apollo cache shared with AlbumViewer)
  const { gallery: galleryDetail, refetch: refetchGallery } = useGallery(galleryContext?._id ?? '');
  const { deletePhoto } = useDeletePhoto();
  const { updatePhoto, loading: updatingPhoto } = useUpdatePhoto();
  const { deleteGallery } = useDeleteGallery();
  const { updateGallery } = useUpdateGallery();
  const { publishGallery } = usePublishGallery();
  const { addAlbumPhotoToGallery } = useAddAlbumPhotoToGallery();
  const { addGalleryPhotoToAlbum } = useAddGalleryPhotoToAlbum();

  const albumAccess = getFeatureAccess(FEATURE_KEYS.MOD_PHOTO_ALBUM);
  if (!photoAlbumEnabled || albumAccess === 'hide') return null;

  const albumPhotos = album?.photos ?? [];
  const galleryPhotos = galleryDetail?.photos ?? [];

  // In gallery context, show gallery photos; otherwise album photos
  const activePhotos: Photo[] = galleryContext ? galleryPhotos : albumPhotos;

  const filteredPhotos = searchQuery
    ? activePhotos.filter((p) => p.caption?.toLowerCase().includes(searchQuery.toLowerCase()))
    : activePhotos;

  const filteredGalleries = searchQuery
    ? galleries.filter((g) => g.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : galleries;

  // Currently selected photo from URL
  const selectedPhotoId = searchParams.get('photo') ?? '';

  // ── Helpers ─────────────────────────────────────────────────────────────────

  const closeMenus = useCallback((): void => {
    setOpenMenuId(null);
    setAddToMenuId(null);
  }, []);

  // ── Gallery header menu ──────────────────────────────────────────────────────

  const openGalleryEdit = (): void => {
    if (!galleryContext) return;
    setGalleryMenuOpen(false);
    setEditTitle(galleryContext.name);
    setEditAutoplay(galleryContext.videoAutoplay ?? false);
    setEditLoop(galleryContext.videoLoop ?? true);
    setGalleryEditOpen(true);
  };

  const handleEditTitleSubmit = async (): Promise<void> => {
    if (!galleryContext || !editTitle.trim() || editTitle.trim() === galleryContext.name) return;
    const updated = await updateGallery(galleryContext._id, { name: editTitle.trim() });
    if (updated) {
      setGalleryContext({ ...galleryContext, name: updated.name });
      void refetchGalleries();
    }
  };

  const handleEditAutoplay = (val: boolean): void => {
    if (!galleryContext) return;
    setEditAutoplay(val);
    setGalleryContext({ ...galleryContext, videoAutoplay: val });
    void updateGallery(galleryContext._id, { videoAutoplay: val });
  };

  const handleEditLoop = (val: boolean): void => {
    if (!galleryContext) return;
    setEditLoop(val);
    setGalleryContext({ ...galleryContext, videoLoop: val });
    void updateGallery(galleryContext._id, { videoLoop: val });
  };

  const handleGalleryPublishToggle = async (galleryId: string, isPublished: boolean): Promise<void> => {
    setGalleryMenuOpen(false);
    const updated = await publishGallery(galleryId, isPublished);
    if (updated && galleryContext && galleryContext._id === galleryId) {
      setGalleryContext({ ...galleryContext, isPublished: updated.isPublished });
    }
    void refetchGalleries();
  };

  const handleGalleryCopyLink = (): void => {
    if (!galleryContext) return;
    const url = `${window.location.origin}/${tenantId}/gallery/${galleryContext._id}`;
    void navigator.clipboard.writeText(url).then(() => {
      setGalleryCopied(true);
      setGalleryMenuOpen(false);
      setTimeout(() => setGalleryCopied(false), 2000);
    });
  };

  const selectPhoto = useCallback((photo: Photo): void => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('photo', photo._id);
    router.replace(`${pathname}?${params.toString()}`);
    closeMenus();
  }, [searchParams, pathname, router, closeMenus]);

  const enterGallery = (gallery: Gallery): void => {
    setGalleryContext(gallery);
    setShowUpload(false);
    setSearchQuery('');
    // Close viewer — user must click a thumbnail to open; don't auto-select
    albumViewerStore.close();
    const params = new URLSearchParams();
    params.set('gallery', gallery._id);
    router.replace(`${pathname}?${params.toString()}`);
  };

  const exitGallery = (): void => {
    setGalleryContext(null);
    setShowUpload(false);
    setSearchQuery('');
    // Close viewer + clear URL → center returns to stream
    albumViewerStore.close();
    router.replace(pathname);
  };

  const handleAdd = (): void => {
    if (galleryContext) {
      setShowUpload((prev) => !prev); // upload to current gallery
    } else if (tab === 'photos') {
      setShowUpload((prev) => !prev); // upload to album
    } else {
      setCreateDialogOpen(true); // create new gallery
    }
  };

  const handleDeletePhoto = async (photoId: string): Promise<void> => {
    closeMenus();
    await deletePhoto(photoId);
    if (galleryContext) {
      void refetchGallery();
    } else {
      void refetchAlbum();
    }
  };

  const handleDeleteGallery = async (galleryId: string): Promise<void> => {
    if (!window.confirm('Delete this gallery? Photos in the gallery will also be deleted.')) return;
    await deleteGallery(galleryId);
    void refetchGalleries();
  };

  const handleAddAlbumPhotoToGallery = async (photoId: string, gallery: Gallery): Promise<void> => {
    closeMenus();
    await addAlbumPhotoToGallery(photoId, gallery._id);
    void refetchGalleries();
  };

  const handleAddGalleryPhotoToAlbum = async (photoId: string): Promise<void> => {
    closeMenus();
    await addGalleryPhotoToAlbum(photoId, spaceId, tenantId);
    void refetchAlbum();
  };

  const handleEditPhoto = (photo: Photo): void => {
    closeMenus();
    setEditingPhoto(photo);
  };

  const handleUpdatePhoto = async (
    photoId: string,
    input: { caption: string; description: string; tags: string[] },
  ): Promise<void> => {
    const updated = await updatePhoto(photoId, {
      caption: input.caption || undefined,
      description: input.description || undefined,
      tags: input.tags.length > 0 ? input.tags : undefined,
    });
    if (updated) {
      setEditingPhoto(null);
      if (galleryContext) void refetchGallery();
      else void refetchAlbum();
    }
  };

  // ── Click disambiguation ────────────────────────────────────────────────────
  // Single click (250ms) → select photo in center viewer
  // Double click → open fullscreen lightbox

  const handlePhotoClick = useCallback((photo: Photo): void => {
    if (openMenuId) { closeMenus(); return; }
    if (clickTimerRef.current) return; // second click in double-click sequence — ignore
    clickTimerRef.current = setTimeout(() => {
      clickTimerRef.current = null;
      selectPhoto(photo);         // update URL for viewer data + thumbnail selection highlight
      albumViewerStore.open(photo._id); // trigger ThreadView re-render via store
    }, 250);
  }, [openMenuId, closeMenus, selectPhoto]);

  const handlePhotoDoubleClick = useCallback((index: number): void => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
      clickTimerRef.current = null;
    }
    setLightboxIndex(index);
  }, []);

  const addLabel = galleryContext
    ? 'Upload to gallery'
    : tab === 'photos' ? 'Upload photos' : 'Create gallery';

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <div className={styles.panel}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className={styles.header}>
        <div className={styles.header__left}>
          {galleryContext ? (
            <button
              type="button"
              className={styles.header__back}
              onClick={exitGallery}
              aria-label="Back to galleries"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
          ) : (
            <FontAwesomeIcon icon={faImages} className={styles.header__icon} />
          )}
          <h2 className={styles.header__title} title={galleryContext?.name}>
            {galleryContext ? galleryContext.name : tab === 'photos' ? 'Photos' : 'Galleries'}
          </h2>
        </div>
        <div className={styles.header__actions}>
          <button
            type="button"
            className={styles.header__btn}
            onClick={() => { setShowSearch((s) => !s); setSearchQuery(''); }}
            aria-label="Search"
            aria-pressed={showSearch}
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>
          {isAdmin && (
            <button
              type="button"
              className={styles.header__btn}
              onClick={handleAdd}
              aria-label={addLabel}
            >
              <FontAwesomeIcon icon={faPlus} />
            </button>
          )}
          {isAdmin && galleryContext && (
            <div ref={galleryMenuRef} className={styles.headerMenu}>
              <button
                type="button"
                className={styles.header__btn}
                onClick={() => setGalleryMenuOpen((v) => !v)}
                aria-label="Gallery options"
                aria-expanded={galleryMenuOpen}
              >
                <FontAwesomeIcon icon={faEllipsisVertical} />
              </button>
              {galleryMenuOpen && (
                <div className={styles.headerMenu__dropdown} role="menu">
                  <button
                    type="button"
                    role="menuitem"
                    className={styles.contextMenu__item}
                    onClick={openGalleryEdit}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} />
                    Edit
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className={styles.contextMenu__item}
                    onClick={() => void handleGalleryPublishToggle(galleryContext._id, !galleryContext.isPublished)}
                  >
                    <FontAwesomeIcon icon={galleryContext.isPublished ? faLock : faGlobe} />
                    {galleryContext.isPublished ? 'Unpublish' : 'Publish'}
                  </button>
                  {galleryContext.isPublished && (
                    <button
                      type="button"
                      role="menuitem"
                      className={styles.contextMenu__item}
                      onClick={handleGalleryCopyLink}
                    >
                      <FontAwesomeIcon icon={galleryCopied ? faCheck : faLink} />
                      {galleryCopied ? 'Copied!' : 'Copy link'}
                    </button>
                  )}
                  <div className={styles.contextMenu__divider} aria-hidden="true" />
                  <button
                    type="button"
                    role="menuitem"
                    className={`${styles.contextMenu__item} ${styles['contextMenu__item--danger']}`}
                    onClick={async () => {
                      setGalleryMenuOpen(false);
                      if (!window.confirm('Delete this gallery? Photos in the gallery will also be deleted.')) return;
                      await deleteGallery(galleryContext._id);
                      void refetchGalleries();
                      exitGallery();
                    }}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                    Delete gallery
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Gallery edit panel ─────────────────────────────────────────────── */}
      {galleryContext && galleryEditOpen && (
        <div className={styles.galleryEdit}>
          <button
            type="button"
            className={styles.galleryEdit__close}
            onClick={() => setGalleryEditOpen(false)}
            aria-label="Close edit panel"
          >
            ×
          </button>

          <div className={styles.galleryEdit__row}>
            <span className={styles.galleryEdit__label}>Title</span>
            <input
              type="text"
              className={styles.galleryEdit__input}
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void handleEditTitleSubmit();
                if (e.key === 'Escape') setGalleryEditOpen(false);
              }}
              onBlur={() => void handleEditTitleSubmit()}
              aria-label="Gallery title"
              autoFocus
            />
          </div>

          <div className={styles.galleryEdit__row}>
            <span className={styles.galleryEdit__label}>Video</span>
            <div className={styles.galleryEdit__toggleGroup}>
              <label className={styles.galleryEdit__toggle}>
                <input
                  type="checkbox"
                  checked={editAutoplay}
                  onChange={(e) => handleEditAutoplay(e.target.checked)}
                />
                Autoplay
              </label>
              <label className={styles.galleryEdit__toggle}>
                <input
                  type="checkbox"
                  checked={editLoop}
                  onChange={(e) => handleEditLoop(e.target.checked)}
                />
                Loop
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ── Search bar ─────────────────────────────────────────────────────── */}
      {showSearch && (
        <div className={styles.search}>
          <input
            type="text"
            className={styles.search__input}
            placeholder={
              galleryContext ? 'Search by caption...'
              : tab === 'photos' ? 'Search by caption...'
              : 'Search galleries...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            aria-label="Search"
          />
        </div>
      )}

      {/* ── Tabs — hidden when inside a gallery ────────────────────────────── */}
      {!galleryContext && isAdmin && (
        <div className={styles.tabs} role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'photos'}
            className={`${styles.tabs__tab} ${tab === 'photos' ? styles['tabs__tab--active'] : ''}`}
            onClick={() => { setTab('photos'); setShowUpload(false); setSearchQuery(''); }}
          >
            Photos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'galleries'}
            className={`${styles.tabs__tab} ${tab === 'galleries' ? styles['tabs__tab--active'] : ''}`}
            onClick={() => { setTab('galleries'); setShowUpload(false); setSearchQuery(''); }}
          >
            Galleries
          </button>
        </div>
      )}

      {/* ── Content ────────────────────────────────────────────────────────── */}
      <div className={styles.content}>

        {/* Upload zone — shown when + is pressed in photo or gallery context */}
        {showUpload && isAdmin && (
          <PhotoUploader
            galleryId={galleryContext?._id}
            onUploadComplete={() => {
              setShowUpload(false);
              if (galleryContext) {
                void refetchGallery();
              } else {
                void refetchAlbum();
              }
            }}
          />
        )}

        {/* ── Photo grid — album or gallery ──────────────────────────────── */}
        {(tab === 'photos' || galleryContext) && (
          <>
            {albumLoading && !galleryContext ? (
              <div className={styles.photoGrid}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className={styles.skeleton} aria-hidden="true" />
                ))}
              </div>
            ) : filteredPhotos.length === 0 ? (
              <div className={styles.empty}>
                <FontAwesomeIcon icon={faImages} className={styles.empty__icon} />
                <p className={styles.empty__text}>
                  {searchQuery ? 'No photos match' : galleryContext ? 'No photos yet' : 'No photos yet'}
                </p>
                {!searchQuery && isAdmin && (
                  <p className={styles.empty__sub}>Click + to upload photos</p>
                )}
              </div>
            ) : (
              <div className={styles.photoGrid}>
                {filteredPhotos.map((photo, photoIdx) => (
                  <div key={photo._id} className={styles.photoItem}>
                    <button
                      type="button"
                      className={`${styles.photoItem__thumb} ${selectedPhotoId === photo._id ? styles['photoItem__thumb--selected'] : ''}`}
                      onClick={() => handlePhotoClick(photo)}
                      onDoubleClick={() => handlePhotoDoubleClick(photoIdx)}
                      aria-label={photo.caption ?? 'View photo'}
                      aria-pressed={selectedPhotoId === photo._id}
                    >
                      <MediaRenderer photo={photo} alt={photo.caption ?? ''} thumbnailMode />
                    </button>

                    {isAdmin && (
                      <button
                        type="button"
                        className={styles.photoItem__menu}
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(openMenuId === photo._id ? null : photo._id);
                          setAddToMenuId(null);
                        }}
                        aria-label="Photo options"
                        aria-haspopup="true"
                        aria-expanded={openMenuId === photo._id}
                      >
                        <FontAwesomeIcon icon={faEllipsis} />
                      </button>
                    )}

                    {/* Context menu */}
                    {openMenuId === photo._id && (
                      <div className={styles.contextMenu} role="menu">
                        {/* Edit details */}
                        <button
                          type="button"
                          role="menuitem"
                          className={styles.contextMenu__item}
                          onClick={() => handleEditPhoto(photo)}
                        >
                          <FontAwesomeIcon icon={faPenToSquare} />
                          Edit details
                        </button>
                        <div className={styles.contextMenu__divider} />

                        {/* Gallery photo: "Add to Album" */}
                        {galleryContext && (
                          <button
                            type="button"
                            role="menuitem"
                            className={styles.contextMenu__item}
                            onClick={() => void handleAddGalleryPhotoToAlbum(photo._id)}
                          >
                            <FontAwesomeIcon icon={faImages} />
                            Add to Album
                          </button>
                        )}

                        {/* Album photo: "Add to Gallery" submenu */}
                        {!galleryContext && galleries.length > 0 && (
                          <>
                            <button
                              type="button"
                              role="menuitem"
                              className={`${styles.contextMenu__item} ${styles['contextMenu__item--hasArrow']}`}
                              onClick={() => setAddToMenuId(addToMenuId === photo._id ? null : photo._id)}
                            >
                              <FontAwesomeIcon icon={faImages} />
                              Add to Gallery
                              <FontAwesomeIcon icon={faChevronRight} className={styles.contextMenu__arrow} />
                            </button>

                            {addToMenuId === photo._id && (
                              <div className={styles.gallerySubmenu}>
                                {galleries.map((g) => (
                                  <button
                                    key={g._id}
                                    type="button"
                                    role="menuitem"
                                    className={styles.gallerySubmenu__item}
                                    onClick={() => void handleAddAlbumPhotoToGallery(photo._id, g)}
                                  >
                                    <span className={styles.gallerySubmenu__name}>{g.name}</span>
                                  </button>
                                ))}
                              </div>
                            )}
                          </>
                        )}

                        <div className={styles.contextMenu__divider} />
                        <button
                          type="button"
                          role="menuitem"
                          className={`${styles.contextMenu__item} ${styles['contextMenu__item--danger']}`}
                          onClick={() => void handleDeletePhoto(photo._id)}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ── Galleries list ──────────────────────────────────────────────── */}
        {tab === 'galleries' && !galleryContext && (
          filteredGalleries.length === 0 ? (
            <div className={styles.empty}>
              <FontAwesomeIcon icon={faImages} className={styles.empty__icon} />
              <p className={styles.empty__text}>{searchQuery ? 'No galleries match' : 'No galleries yet'}</p>
              {!searchQuery && (
                <p className={styles.empty__sub}>Click + to create a gallery</p>
              )}
            </div>
          ) : (
            <div className={styles.galleryList}>
              {filteredGalleries.map((gallery) => (
                <GalleryCard
                  key={gallery._id}
                  gallery={gallery}
                  onEdit={() => enterGallery(gallery)}
                  onDelete={() => void handleDeleteGallery(gallery._id)}
                  onPublishToggle={(id, isPublished) => void handleGalleryPublishToggle(id, isPublished)}
                />
              ))}
            </div>
          )
        )}
      </div>

      {/* ── Backdrop (closes menus) ─────────────────────────────────────────── */}
      {(openMenuId ?? addToMenuId) && (
        <div className={styles.backdrop} onClick={closeMenus} aria-hidden="true" />
      )}

      {/* ── Create Gallery dialog ──────────────────────────────────────────── */}
      {createDialogOpen && (
        <GalleryCreateDialog
          spaceId={spaceId}
          tenantId={tenantId}
          onSave={(gallery) => {
            setCreateDialogOpen(false);
            void refetchGalleries();
            // Drop straight into the new gallery so user can upload photos immediately
            enterGallery(gallery);
          }}
          onClose={() => setCreateDialogOpen(false)}
        />
      )}

      {/* ── Photo edit panel ───────────────────────────────────────────────── */}
      {editingPhoto && (
        <PhotoEditPanel
          photo={editingPhoto}
          saving={updatingPhoto}
          onSave={(input) => void handleUpdatePhoto(editingPhoto._id, input)}
          onClose={() => setEditingPhoto(null)}
        />
      )}

      {/* ── Fullscreen lightbox — portaled to document.body ────────────────── */}
      {lightboxIndex !== null &&
        createPortal(
          <Lightbox
            photos={activePhotos}
            activeIndex={lightboxIndex}
            onIndexChange={setLightboxIndex}
            onClose={() => setLightboxIndex(null)}
            videoAutoplay={galleryContext?.videoAutoplay ?? false}
            videoLoop={galleryContext?.videoLoop ?? true}
          />,
          document.body,
        )}
    </div>
  );
};

export default AlbumPanel;
