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
} from '@graphql/album.graphql';
import type { Gallery } from 'types/album.types';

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
} => {
  const { data, loading, error } = useQuery(GET_GALLERY, {
    variables: { galleryId },
    skip: !galleryId,
    errorPolicy: 'all',
  });

  return {
    gallery: (data?.getGallery ?? null) as Gallery | null,
    loading,
    error: error?.message ?? null,
  };
};

// ─── useCreateGallery ─────────────────────────────────────────────────────────

interface CreateGalleryArgs {
  spaceId: string;
  tenantId: string;
  name: string;
  description?: string;
  photoIds: string[];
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
  photoIds?: string[];
  coverPhotoId?: string;
  // TODO: Phase 5 — add landingPageConfig: GalleryLandingPageConfigInput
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
