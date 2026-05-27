'use client';
import { useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  GET_SPACE_GALLERIES,
  GET_GALLERY,
  CREATE_GALLERY,
  UPDATE_GALLERY,
  DELETE_GALLERY,
  PUBLISH_GALLERY,
  ADD_PHOTOS_TO_GALLERY,
  ADD_GALLERY_PHOTO_TO_ALBUM,
  ADD_ALBUM_PHOTO_TO_GALLERY,
  RECORD_GALLERY_VIEW,
} from '@graphql/album.graphql';
import { uploadImageByPath } from 'utils/image/uploadImage';
import { uploadFile } from 'utils/image/uploadFile';
import { getYoutubeThumbnailUrl } from 'utils/media/videoEmbed';
import type { Gallery, Photo } from 'types/album.types';

// ─── useSpaceGalleries ────────────────────────────────────────────────────────

export const useSpaceGalleries = (
  spaceId: string,
  publishedOnly?: boolean,
): {
  galleries: Gallery[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_SPACE_GALLERIES, {
    variables: { spaceId, publishedOnly: publishedOnly ?? false },
    skip: !spaceId,
    errorPolicy: 'all',
  });

  return {
    galleries: (data?.getSpaceGalleries ?? []) as Gallery[],
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

// ─── useGallery ───────────────────────────────────────────────────────────────

export const useGallery = (galleryId: string): {
  gallery: Gallery | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_GALLERY, {
    variables: { galleryId },
    skip: !galleryId,
    errorPolicy: 'all',
  });

  return {
    gallery: (data?.getGallery ?? null) as Gallery | null,
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

// ─── useCreateGallery ─────────────────────────────────────────────────────────

interface CreateGalleryArgs {
  spaceId: string;
  tenantId: string;
  name: string;
  description?: string;
  coverPhotoId?: string;
}

export const useCreateGallery = (): {
  createGallery: (args: CreateGalleryArgs) => Promise<Gallery | null>;
  loading: boolean;
} => {
  const [createGalleryMutation, { loading }] = useMutation(CREATE_GALLERY);

  const createGallery = useCallback(async (args: CreateGalleryArgs): Promise<Gallery | null> => {
    const { data } = await createGalleryMutation({ variables: args });
    return (data?.createGallery ?? null) as Gallery | null;
  }, [createGalleryMutation]);

  return { createGallery, loading };
};

// ─── useUpdateGallery ─────────────────────────────────────────────────────────

interface UpdateGalleryInput {
  name?: string;
  description?: string;
  coverPhotoId?: string;
  videoAutoplay?: boolean;
  videoLoop?: boolean;
}

export const useUpdateGallery = (): {
  updateGallery: (galleryId: string, input: UpdateGalleryInput) => Promise<Gallery | null>;
  loading: boolean;
} => {
  const [updateGalleryMutation, { loading }] = useMutation(UPDATE_GALLERY);

  const updateGallery = useCallback(async (
    galleryId: string,
    input: UpdateGalleryInput,
  ): Promise<Gallery | null> => {
    const { data } = await updateGalleryMutation({ variables: { galleryId, input } });
    return (data?.updateGallery ?? null) as Gallery | null;
  }, [updateGalleryMutation]);

  return { updateGallery, loading };
};

// ─── useDeleteGallery ─────────────────────────────────────────────────────────

export const useDeleteGallery = (): {
  deleteGallery: (galleryId: string) => Promise<boolean>;
  loading: boolean;
} => {
  const [deleteGalleryMutation, { loading }] = useMutation(DELETE_GALLERY);

  const deleteGallery = useCallback(async (galleryId: string): Promise<boolean> => {
    const { data } = await deleteGalleryMutation({ variables: { galleryId } });
    return (data?.deleteGallery ?? false) as boolean;
  }, [deleteGalleryMutation]);

  return { deleteGallery, loading };
};

// ─── usePublishGallery ────────────────────────────────────────────────────────
// isPublished: true IS the stream pin flag — no separate pin mutation needed.

export const usePublishGallery = (): {
  publishGallery: (galleryId: string, isPublished: boolean) => Promise<Gallery | null>;
  loading: boolean;
} => {
  const [publishGalleryMutation, { loading }] = useMutation(PUBLISH_GALLERY);

  const publishGallery = useCallback(async (
    galleryId: string,
    isPublished: boolean,
  ): Promise<Gallery | null> => {
    const { data } = await publishGalleryMutation({ variables: { galleryId, isPublished } });
    return (data?.publishGallery ?? null) as Gallery | null;
  }, [publishGalleryMutation]);

  return { publishGallery, loading };
};

// ─── useAddPhotosToGallery ────────────────────────────────────────────────────
//
// Upload orchestrator for gallery photos — mirrors useAddPhotos from useAlbum.ts.
// Flow: upload each file to S3 → collect { url, blurhash } → call ADD_PHOTOS_TO_GALLERY.
// Gallery photos are independent from the space album and only appear in that gallery.

interface AddPhotosToGalleryArgs {
  galleryId: string;
  spaceId: string;
  tenantId: string;
  uploadedBy: string;
  files: File[];
}

export const useAddPhotosToGallery = (): {
  addPhotosToGallery: (args: AddPhotosToGalleryArgs) => Promise<Photo[]>;
  loading: boolean;
} => {
  const [addPhotosToGalleryMutation, { loading }] = useMutation(ADD_PHOTOS_TO_GALLERY);

  const addPhotosToGallery = useCallback(async ({
    galleryId,
    spaceId,
    tenantId,
    uploadedBy,
    files,
  }: AddPhotosToGalleryArgs): Promise<Photo[]> => {
    const batchTs = Date.now();
    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    const videoFiles = files.filter((f) => f.type.startsWith('video/'));

    const photoInputs: Record<string, unknown>[] = [];

    if (imageFiles.length > 0) {
      const results = await Promise.all(
        imageFiles.map((file, i) =>
          uploadImageByPath(file, `albums/${spaceId}/galleries/${galleryId}/${batchTs}-${i}`),
        ),
      );
      for (const result of results) {
        photoInputs.push({
          url: (result?.data?.image ?? result?.image) as string,
          blurhash: (result?.data?.blurhash_code ?? result?.blurhash_code) as string | undefined,
          mediaType: 'photo',
          uploadedBy,
        });
      }
    }

    if (videoFiles.length > 0) {
      const results = await Promise.all(videoFiles.map((file) => uploadFile({ file })));
      for (const result of results) {
        photoInputs.push({ url: result.url, mediaType: 'video', uploadedBy });
      }
    }

    const { data } = await addPhotosToGalleryMutation({
      variables: { galleryId, spaceId, tenantId, photos: photoInputs },
    });

    return (data?.addPhotosToGallery ?? []) as Photo[];
  }, [addPhotosToGalleryMutation]);

  return { addPhotosToGallery, loading };
};

// ─── useAddGalleryPhotoToAlbum ────────────────────────────────────────────────
// 3-dot "Add to Album" on a gallery photo — promotes it to the main space album.

export const useAddGalleryPhotoToAlbum = (): {
  addGalleryPhotoToAlbum: (photoId: string, spaceId: string, tenantId: string) => Promise<Photo | null>;
  loading: boolean;
} => {
  const [addMutation, { loading }] = useMutation(ADD_GALLERY_PHOTO_TO_ALBUM);

  const addGalleryPhotoToAlbum = useCallback(async (
    photoId: string,
    spaceId: string,
    tenantId: string,
  ): Promise<Photo | null> => {
    const { data } = await addMutation({ variables: { photoId, spaceId, tenantId } });
    return (data?.addGalleryPhotoToAlbum ?? null) as Photo | null;
  }, [addMutation]);

  return { addGalleryPhotoToAlbum, loading };
};

// ─── useRecordGalleryView ─────────────────────────────────────────────────────
// Attribution — fires once on public gallery page mount. @aws_api_key route.

interface RecordGalleryViewInput {
  galleryId: string;
  userId?: string;
  sourceType: string; // 'email' | 'social' | 'external' | 'qr'
  ref?: string;
}

export const useRecordGalleryView = (): {
  recordGalleryView: (input: RecordGalleryViewInput) => Promise<void>;
} => {
  const [recordMutation] = useMutation(RECORD_GALLERY_VIEW);

  const recordGalleryView = useCallback(async (input: RecordGalleryViewInput): Promise<void> => {
    try {
      await recordMutation({ variables: { input } });
    } catch {
      // Non-critical — swallow attribution errors silently
    }
  }, [recordMutation]);

  return { recordGalleryView };
};

// ─── useAddVideoLinkToGallery ─────────────────────────────────────────────────
// Adds a YouTube or Google Drive linked video to a gallery without any file upload.

interface AddVideoLinkToGalleryArgs {
  galleryId: string;
  spaceId: string;
  tenantId: string;
  uploadedBy: string;
  videoUrl: string;
  caption?: string;
}

export const useAddVideoLinkToGallery = (): {
  addVideoLink: (args: AddVideoLinkToGalleryArgs) => Promise<Photo | null>;
  loading: boolean;
} => {
  const [addPhotosToGalleryMutation, { loading }] = useMutation(ADD_PHOTOS_TO_GALLERY);

  const addVideoLink = useCallback(async ({
    galleryId,
    spaceId,
    tenantId,
    uploadedBy,
    videoUrl,
    caption,
  }: AddVideoLinkToGalleryArgs): Promise<Photo | null> => {
    const thumbnailUrl = getYoutubeThumbnailUrl(videoUrl) ?? '';
    const { data } = await addPhotosToGalleryMutation({
      variables: {
        galleryId,
        spaceId,
        tenantId,
        photos: [{
          url: thumbnailUrl,
          mediaType: 'video',
          videoLinkUrl: videoUrl,
          caption: caption || undefined,
          uploadedBy,
        }],
      },
    });
    return ((data?.addPhotosToGallery ?? []) as Photo[])[0] ?? null;
  }, [addPhotosToGalleryMutation]);

  return { addVideoLink, loading };
};

// ─── useAddAlbumPhotoToGallery ────────────────────────────────────────────────
// 3-dot "Add to Gallery" on an album photo — copies it into a specific gallery.

export const useAddAlbumPhotoToGallery = (): {
  addAlbumPhotoToGallery: (photoId: string, galleryId: string) => Promise<Photo | null>;
  loading: boolean;
} => {
  const [addMutation, { loading }] = useMutation(ADD_ALBUM_PHOTO_TO_GALLERY);

  const addAlbumPhotoToGallery = useCallback(async (
    photoId: string,
    galleryId: string,
  ): Promise<Photo | null> => {
    const { data } = await addMutation({ variables: { photoId, galleryId } });
    return (data?.addAlbumPhotoToGallery ?? null) as Photo | null;
  }, [addMutation]);

  return { addAlbumPhotoToGallery, loading };
};
