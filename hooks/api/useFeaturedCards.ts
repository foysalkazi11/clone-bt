'use client';
import { useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  GET_HUB_FEATURED_CARDS,
  CREATE_FEATURED_CARD,
  UPDATE_FEATURED_CARD,
  DELETE_FEATURED_CARD,
  DISMISS_FEATURED_CARD,
} from 'graphql/featuredCard.graphql';
import type { FeaturedCard, CreateFeaturedCardInput, UpdateFeaturedCardInput } from 'types/featuredCard.types';

export const useHubFeaturedCards = (spaceId: string, tenantId: string, userId: string): {
  cards: FeaturedCard[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_HUB_FEATURED_CARDS, {
    variables: { spaceId, tenantId, userId },
    skip: !spaceId || !tenantId || !userId,
    errorPolicy: 'all',
  });

  return {
    cards: (data?.getHubFeaturedCards ?? []) as FeaturedCard[],
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

export const useFeaturedCardMutations = () => {
  const [createMutation] = useMutation(CREATE_FEATURED_CARD);
  const [updateMutation] = useMutation(UPDATE_FEATURED_CARD);
  const [deleteMutation] = useMutation(DELETE_FEATURED_CARD);
  const [dismissMutation] = useMutation(DISMISS_FEATURED_CARD);

  const createCard = useCallback(
    async (input: CreateFeaturedCardInput): Promise<FeaturedCard | null> => {
      const { data } = await createMutation({ variables: { input } });
      return (data?.createFeaturedCard ?? null) as FeaturedCard | null;
    },
    [createMutation],
  );

  const updateCard = useCallback(
    async (cardId: string, input: UpdateFeaturedCardInput): Promise<FeaturedCard | null> => {
      const { data } = await updateMutation({ variables: { cardId, input } });
      return (data?.updateFeaturedCard ?? null) as FeaturedCard | null;
    },
    [updateMutation],
  );

  const deleteCard = useCallback(
    async (cardId: string): Promise<boolean> => {
      const { data } = await deleteMutation({ variables: { cardId } });
      return data?.deleteFeaturedCard ?? false;
    },
    [deleteMutation],
  );

  const dismissCard = useCallback(
    async (cardId: string, userId: string): Promise<boolean> => {
      const { data } = await dismissMutation({ variables: { cardId, userId } });
      return data?.dismissFeaturedCard ?? false;
    },
    [dismissMutation],
  );

  return { createCard, updateCard, deleteCard, dismissCard };
};
