'use client';
import { useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_SPACE_ALBUM, ADD_PHOTOS_TO_ALBUM, DELETE_PHOTO } from '@graphql/album.graphql';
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
    // Step 1: upload all files to S3 via existing utility
    const uploadResults = await Promise.all(
      files.map((file) => uploadImageByPath(file, `albums/${spaceId}`)),
    );

    // Step 2: map upload results → PhotoInput shape for the mutation
    // result.image is the canonical URL field; blurhash_code is the blurhash
    const photos = uploadResults.map((result, i) => ({
      url: result.image as string,
      blurhash: result.blurhash_code as string | undefined,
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
