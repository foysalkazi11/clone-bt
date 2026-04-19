'use client';
import { useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_SPACE_ALBUM, ADD_PHOTOS_TO_ALBUM, DELETE_PHOTO, UPDATE_PHOTO } from '@graphql/album.graphql';
import { uploadImageByPath } from 'utils/image/uploadImage';
import { uploadFile } from 'utils/image/uploadFile';
import { getYoutubeThumbnailUrl } from 'utils/media/videoEmbed';
import type { SpaceAlbum, Photo } from 'types/album.types';

// ─── useSpaceAlbum ────────────────────────────────────────────────────────────

export const useSpaceAlbum = (spaceId: string): {
  album: SpaceAlbum | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_SPACE_ALBUM, {
    variables: { spaceId },
    skip: !spaceId,
    errorPolicy: 'all',
  });

  return {
    album: (data?.getSpaceAlbum ?? null) as SpaceAlbum | null,
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

// ─── useAddPhotos ─────────────────────────────────────────────────────────────
//
// Full upload orchestrator — never call uploadImageByPath directly from a component.
// Flow: upload each file → collect { url, blurhash } → call ADD_PHOTOS_TO_ALBUM mutation.

interface AddPhotosArgs {
  spaceId: string;
  tenantId: string;
  uploadedBy: string; // userId of the uploader
  files: File[];
}

export const useAddPhotos = (): {
  addPhotos: (args: AddPhotosArgs) => Promise<Photo[]>;
  loading: boolean;
} => {
  const [addPhotosToAlbum, { loading }] = useMutation(ADD_PHOTOS_TO_ALBUM);

  const addPhotos = useCallback(async ({
    spaceId,
    tenantId,
    uploadedBy,
    files,
  }: AddPhotosArgs): Promise<Photo[]> => {
    const batchTs = Date.now();
    const imageFiles = files.filter((f) => f.type.startsWith('image/'));
    const videoFiles = files.filter((f) => f.type.startsWith('video/'));

    const photoInputs: Record<string, unknown>[] = [];

    if (imageFiles.length > 0) {
      const results = await Promise.all(
        imageFiles.map((file, i) =>
          uploadImageByPath(file, `albums/${spaceId}/${batchTs}-${i}`),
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

    const { data } = await addPhotosToAlbum({
      variables: { spaceId, tenantId, photos: photoInputs },
    });

    return (data?.addPhotosToAlbum ?? []) as Photo[];
  }, [addPhotosToAlbum]);

  return { addPhotos, loading };
};

// ─── useDeletePhoto ───────────────────────────────────────────────────────────

export const useDeletePhoto = (): {
  deletePhoto: (photoId: string) => Promise<boolean>;
  loading: boolean;
} => {
  const [deletePhotoMutation, { loading }] = useMutation(DELETE_PHOTO);

  const deletePhoto = useCallback(async (photoId: string): Promise<boolean> => {
    const { data } = await deletePhotoMutation({ variables: { photoId } });
    return (data?.deletePhoto ?? false) as boolean;
  }, [deletePhotoMutation]);

  return { deletePhoto, loading };
};

// ─── useAddVideoLink ──────────────────────────────────────────────────────────
// Adds a YouTube or Google Drive linked video to the album without any file upload.

interface AddVideoLinkArgs {
  spaceId: string;
  tenantId: string;
  uploadedBy: string;
  videoUrl: string;
  caption?: string;
}

export const useAddVideoLink = (): {
  addVideoLink: (args: AddVideoLinkArgs) => Promise<Photo | null>;
  loading: boolean;
} => {
  const [addPhotosToAlbum, { loading }] = useMutation(ADD_PHOTOS_TO_ALBUM);

  const addVideoLink = useCallback(async ({
    spaceId,
    tenantId,
    uploadedBy,
    videoUrl,
    caption,
  }: AddVideoLinkArgs): Promise<Photo | null> => {
    const thumbnailUrl = getYoutubeThumbnailUrl(videoUrl) ?? '';
    const { data } = await addPhotosToAlbum({
      variables: {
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
    return ((data?.addPhotosToAlbum ?? []) as Photo[])[0] ?? null;
  }, [addPhotosToAlbum]);

  return { addVideoLink, loading };
};

// ─── useUpdatePhoto ───────────────────────────────────────────────────────────
// Partial update — caption, description, tags. Fires updatePhoto mutation.

interface UpdatePhotoInput {
  caption?: string;
  description?: string;
  tags?: string[];
}

export const useUpdatePhoto = (): {
  updatePhoto: (photoId: string, input: UpdatePhotoInput) => Promise<Photo | null>;
  loading: boolean;
} => {
  const [updatePhotoMutation, { loading }] = useMutation(UPDATE_PHOTO);

  const updatePhoto = useCallback(async (
    photoId: string,
    input: UpdatePhotoInput,
  ): Promise<Photo | null> => {
    const { data } = await updatePhotoMutation({ variables: { photoId, input } });
    return (data?.updatePhoto ?? null) as Photo | null;
  }, [updatePhotoMutation]);

  return { updatePhoto, loading };
};
