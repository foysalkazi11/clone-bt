'use client';

import { useMemo } from 'react';
import { useQuery } from '@apollo/client';
import { useSpace } from 'context/Space.context';
import { GET_SPACE_HUB_SETTINGS } from 'graphql/hub.graphql';
import type { HubLayout } from 'types/hub.types';
import { DEFAULT_HUB_LAYOUT, DEFAULT_HUB_RIGHT_LAYOUT } from 'utils/hubDefaultLayout';

interface UseHubLayoutReturn {
  centerLayout: HubLayout;
  rightLayout: HubLayout;
  loading: boolean;
}

export const useHubLayout = (): UseHubLayoutReturn => {
  const { id: spaceId } = useSpace();

  const { data, loading } = useQuery(GET_SPACE_HUB_SETTINGS, {
    variables: { spaceId },
    skip: !spaceId,
    errorPolicy: 'all',
  });

  const allRows = useMemo(() => {
    const hubInfo = (data?.getSpaceById as Record<string, unknown> | undefined)
      ?.hubSettingInfo as Record<string, unknown> | undefined;
    const settings = hubInfo?.settings as Record<string, unknown> | undefined;
    return (settings?.hubLayout as HubLayout | undefined)?.rows ?? null;
  }, [data]);

  const centerLayout = useMemo<HubLayout>(() => {
    if (!allRows) return DEFAULT_HUB_LAYOUT;
    const rows = allRows.filter((r) => !r.id.startsWith('rrow-'));
    return rows.length > 0 ? { rows } : DEFAULT_HUB_LAYOUT;
  }, [allRows]);

  const rightLayout = useMemo<HubLayout>(() => {
    if (!allRows) return DEFAULT_HUB_RIGHT_LAYOUT;
    const rows = allRows.filter((r) => r.id.startsWith('rrow-'));
    return rows.length > 0 ? { rows } : DEFAULT_HUB_RIGHT_LAYOUT;
  }, [allRows]);

  return { centerLayout, rightLayout, loading };
};
