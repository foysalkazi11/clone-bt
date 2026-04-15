'use client';
import React, { Fragment, useState, useCallback } from 'react';
import { usePanel } from 'context/Panel.context';
import { useFitContext } from 'context/Fit.context';
import { useSpace } from 'context/Space.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { RoleAccessEnum } from '@type/graphql';
import { useMediaQuery } from 'hooks/interface/useMediaQuery';
import { useSearchParams } from 'next/navigation';
import useSwipe from 'library/swipeable';
import { useSpaceAlbum } from 'hooks/api/useAlbum';
import { FEATURE_KEYS } from 'constants/featureKeys';
import Panel from '@atomic/molecules/Panel/Panel.component';
import AlbumBrowser from '@atomic/pages/album/AlbumBrowser.component';
import PhotoUploader from '@atomic/pages/album/PhotoUploader.component';
import GalleryEditor from '@atomic/pages/album/GalleryEditor.component';
import AlbumSettings from '@atomic/pages/album/AlbumSettings.component';
import GalleryViewer from '@atomic/pages/album/GalleryViewer.component';
import GalleryThumbnailStrip from '@atomic/pages/album/GalleryThumbnailStrip.component';
import { faImages } from '@fortawesome/pro-regular-svg-icons';
import { faImages as faImagesSolid } from '@fortawesome/pro-solid-svg-icons';
import getCenterWidth from 'utils/ui/getCenterWidth';
import type { AlbumBrowserLayout, Gallery } from 'types/album.types';
import styles from './album.module.scss';

type AlbumMode = 'browse' | 'viewer';
type RightPanelView = 'upload' | 'settings' | 'editor' | 'thumbnails';

const AlbumPage = (): React.ReactElement | null => {
  const { right, left, toggle } = usePanel();
  const isMd = useMediaQuery('md');
  // Pre-select a gallery when navigated from StreamGalleryCard (?gallery=id)
  const searchParams = useSearchParams();
  const galleryParam = searchParams?.get('gallery') ?? null;
  const isLg = useMediaQuery('lg');
  const { id: spaceId, tenant: tenantId } = useSpace();
  const { getFeatureAccess, photoAlbumEnabled } = useFitContext();
  const { currentSettingAccess } = useUserRoleAccess();
  const isAdmin = currentSettingAccess?.root !== RoleAccessEnum.Na;

  // Album query — all ops are backend-blocked; loading will resolve to false with no data
  const { album, loading, refetch } = useSpaceAlbum(spaceId);

  // Mode state
  const [mode, setMode] = useState<AlbumMode>('browse');
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [rightView, setRightView] = useState<RightPanelView>('upload');
  const [layout, setLayout] = useState<AlbumBrowserLayout>('grid');
  const [editingGallery, setEditingGallery] = useState<Gallery | null>(null);

  // Swipe handlers (mirrors shelves pattern)
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle('right'),
    onSwipedRight: () => toggle('left'),
  });
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle('right'),
  });

  // Fit gate
  const albumAccess = getFeatureAccess(FEATURE_KEYS.MOD_PHOTO_ALBUM);

  if (!photoAlbumEnabled || albumAccess === 'hide') return null;

  // Space setting — stub: space?.albumEnabled ?? false (backend-blocked)
  // Nav item gating is handled in the sidemenu; the page renders regardless for direct URL access
  const photos = album?.photos ?? [];

  const openViewer = useCallback((index: number): void => {
    setActivePhotoIndex(index);
    setMode('viewer');
    setRightView('thumbnails');
  }, []);

  const closeViewer = useCallback((): void => {
    setMode('browse');
    setRightView('upload');
  }, []);

  const openEditor = useCallback((gallery?: Gallery): void => {
    setEditingGallery(gallery ?? null);
    setRightView('editor');
  }, []);

  const handleEditorClose = (): void => {
    setEditingGallery(null);
    setRightView('upload');
  };

  const handleEditorSave = (_gallery: Gallery): void => {
    setEditingGallery(null);
    setRightView('upload');
  };

  const handleUploadComplete = (): void => {
    void refetch();
  };

  // ── Center panel ────────────────────────────────────────────────────────────
  const renderCenter = (): React.ReactElement => {
    if (mode === 'viewer') {
      return (
        <GalleryViewer
          photos={photos}
          activeIndex={activePhotoIndex}
          onIndexChange={setActivePhotoIndex}
          onClose={closeViewer}
        />
      );
    }
    return (
      <AlbumBrowser
        photos={photos}
        loading={loading}
        layout={layout}
        onPhotoClick={openViewer}
      />
    );
  };

  // ── Right panel content ─────────────────────────────────────────────────────
  const renderRightContent = (): React.ReactElement | null => {
    if (mode === 'viewer') {
      return (
        <GalleryThumbnailStrip
          photos={photos}
          activeIndex={activePhotoIndex}
          onThumbnailClick={setActivePhotoIndex}
        />
      );
    }
    if (rightView === 'settings') {
      return (
        <AlbumSettings
          layout={layout}
          onLayoutChange={setLayout}
          onClose={() => setRightView('upload')}
        />
      );
    }
    if (rightView === 'editor') {
      return (
        <GalleryEditor
          spaceId={spaceId}
          tenantId={tenantId}
          albumPhotos={photos}
          existingGallery={editingGallery}
          onSave={handleEditorSave}
          onClose={handleEditorClose}
        />
      );
    }
    return (
      <div className={styles.rightContent}>
        {/* Upload zone — admin/authorized users only */}
        <PhotoUploader onUploadComplete={handleUploadComplete} />

        {/* Settings trigger — admin only */}
        {isAdmin && (
          <button
            type="button"
            className={styles.settingsBtn}
            onClick={() => setRightView('settings')}
            aria-label="Album settings"
          >
            Album Settings
          </button>
        )}
      </div>
    );
  };

  return (
    <Fragment>
      <main
        style={getCenterWidth(left, right, isMd, isLg)}
        className={styles.center}
        {...centerPanel}
      >
        {renderCenter()}
      </main>

      <Panel
        always
        open={right}
        width={right ? '33%' : '0%'}
        icon={faImages}
        iconSolid={faImagesSolid}
        direction="right"
        onToggle={() => toggle('right')}
      >
        <div
          className={styles.rightPanel}
          {...rightPanel}
        >
          {renderRightContent()}
        </div>
      </Panel>
    </Fragment>
  );
};

export default AlbumPage;
