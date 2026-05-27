// External store for album viewer open/close state.
// Used by both AlbumPanel (right slot) and the center catchAll — parallel route slots
// share a React tree through the room layout but can't easily share React context across
// slot boundaries. A module-level store with listeners is the simplest reliable bridge.

import { useSyncExternalStore } from 'react';

type Listener = () => void;

class AlbumViewerStore {
  private photoId: string | null = null;
  private listeners: Set<Listener> = new Set();

  getPhotoId = (): string | null => this.photoId;

  open = (photoId: string): void => {
    this.photoId = photoId;
    this.listeners.forEach((l) => l());
  };

  close = (): void => {
    this.photoId = null;
    this.listeners.forEach((l) => l());
  };

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => { this.listeners.delete(listener); };
  };
}

export const albumViewerStore = new AlbumViewerStore();

// ─── useAlbumViewer ───────────────────────────────────────────────────────────
// React 18 external-store hook. useSyncExternalStore prevents tearing and is
// guaranteed to re-render the subscriber synchronously when the store mutates.

export const useAlbumViewer = (): {
  photoId: string | null;
  open: (photoId: string) => void;
  close: () => void;
} => {
  const photoId = useSyncExternalStore(
    albumViewerStore.subscribe,
    albumViewerStore.getPhotoId,
    albumViewerStore.getPhotoId, // server snapshot (always null)
  );

  return { photoId, open: albumViewerStore.open, close: albumViewerStore.close };
};
