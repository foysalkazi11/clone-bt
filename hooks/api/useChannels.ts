'use client';
import { useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  GET_SPACE_CHANNELS,
  CREATE_CHANNEL,
  UPDATE_CHANNEL,
  DELETE_CHANNEL,
} from 'graphql/channel.graphql';
import type { Channel, CreateChannelInput, UpdateChannelInput } from 'types/channel.types';

export const useSpaceChannels = (spaceId: string, tenantId: string): {
  channels: Channel[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_SPACE_CHANNELS, {
    variables: { spaceId, tenantId },
    skip: !spaceId || !tenantId,
    errorPolicy: 'all',
  });

  return {
    channels: (data?.getSpaceChannels ?? []) as Channel[],
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

export const useChannelMutations = () => {
  const [createChannelMutation] = useMutation(CREATE_CHANNEL);
  const [updateChannelMutation] = useMutation(UPDATE_CHANNEL);
  const [deleteChannelMutation] = useMutation(DELETE_CHANNEL);

  const createChannel = useCallback(
    async (input: CreateChannelInput): Promise<Channel | null> => {
      const { data } = await createChannelMutation({ variables: { input } });
      return (data?.createChannel ?? null) as Channel | null;
    },
    [createChannelMutation],
  );

  const updateChannel = useCallback(
    async (channelId: string, input: UpdateChannelInput): Promise<Channel | null> => {
      const { data } = await updateChannelMutation({ variables: { channelId, input } });
      return (data?.updateChannel ?? null) as Channel | null;
    },
    [updateChannelMutation],
  );

  const deleteChannel = useCallback(
    async (channelId: string): Promise<boolean> => {
      const { data } = await deleteChannelMutation({ variables: { channelId } });
      return data?.deleteChannel ?? false;
    },
    [deleteChannelMutation],
  );

  return { createChannel, updateChannel, deleteChannel };
};
