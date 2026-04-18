'use client';
import { useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_SPACE_ALBUM, ADD_PHOTOS_TO_ALBUM, DELETE_PHOTO, UPDATE_PHOTO } from '@graphql/album.graphql';
import { uploadImageByPath } from 'utils/image/uploadImage';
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
    // Step 1: upload all files to S3 via existing utility.
    // Each file gets a unique path — batch timestamp + index prevents S3 key collisions
    // when multiple files are uploaded in the same call.
    const batchTs = Date.now();
    const uploadResults = await Promise.all(
      files.map((file, index) =>
        uploadImageByPath(file, `albums/${spaceId}/${batchTs}-${index}`),
      ),
    );

    // Step 2: map upload results → PhotoInput shape for the mutation
    // uploadImageByPath returns response.data; the actual URL is nested at result.data.image
    const photos = uploadResults.map((result) => ({
      url: (result?.data?.image ?? result?.image) as string,
      blurhash: (result?.data?.blurhash_code ?? result?.blurhash_code) as string | undefined,
      caption: undefined,
      uploadedBy,
    }));

    // Step 3: persist to MongoDB via AppSync resolver
    const { data } = await addPhotosToAlbum({
      variables: { spaceId, tenantId, photos },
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
