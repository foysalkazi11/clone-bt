'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useMutation } from '@apollo/client';
import { SAVE_HUB_LAYOUT } from 'graphql/hub.graphql';
import { useSpace } from 'context/Space.context';
import { useTenant } from 'context/Tenant.context';
import { useHubLayout } from 'hooks/api/useHubLayout';
import type { HubLayout } from 'types/hub.types';

interface HubEditContextValue {
  isEditing: boolean;
  enterEdit: () => void;
  exitEdit: () => void;
  layout: HubLayout;
  moveRow: (activeId: string, overId: string) => void;
  saveLayout: () => Promise<void>;
  isSaving: boolean;
}

const HubEditContext = createContext<HubEditContextValue | null>(null);

export const HubEditProvider = ({ children }: React.PropsWithChildren): React.ReactElement => {
  const { id: spaceId } = useSpace();
  const { id: tenantId } = useTenant();
  const { centerLayout } = useHubLayout();

  const [isEditing, setIsEditing] = useState(false);
  const [layout, setLayout] = useState<HubLayout>(centerLayout);

  // Keep layout in sync with DB when not in edit mode (handles initial load + external updates)
  useEffect(() => {
    if (!isEditing) setLayout(centerLayout);
  }, [centerLayout, isEditing]);

  const [saveMutation, { loading: isSaving }] = useMutation(SAVE_HUB_LAYOUT);

  const enterEdit = useCallback(() => {
    setLayout(centerLayout);
    setIsEditing(true);
  }, [centerLayout]);

  const exitEdit = useCallback(() => setIsEditing(false), []);

  const moveRow = useCallback((activeId: string, overId: string) => {
    setLayout((prev) => {
      const rows = [...prev.rows];
      const from = rows.findIndex((r) => r.id === activeId);
      const to = rows.findIndex((r) => r.id === overId);
      if (from === -1 || to === -1) return prev;
      const [moved] = rows.splice(from, 1);
      rows.splice(to, 0, moved);
      return { ...prev, rows };
    });
  }, []);

  const saveLayout = useCallback(async () => {
    await saveMutation({
      variables: {
        spaceId,
        tenantId,
        layout: {
          rows: layout.rows.map((row) => ({
            id: row.id,
            blocks: row.blocks.map((b) => ({
              id: b.id,
              type: b.type,
              viewMode: b.viewMode ?? null,
              style: b.style ?? null,
              span: b.span ?? null,
            })),
            ratio: row.ratio,
            height: row.height ?? null,
          })),
        },
      },
    });
    setIsEditing(false);
  }, [saveMutation, spaceId, tenantId, layout]);

  const value = useMemo<HubEditContextValue>(
    () => ({ isEditing, enterEdit, exitEdit, layout, moveRow, saveLayout, isSaving }),
    [isEditing, enterEdit, exitEdit, layout, moveRow, saveLayout, isSaving],
  );

  return <HubEditContext.Provider value={value}>{children}</HubEditContext.Provider>;
};

export const useHubEdit = (): HubEditContextValue => {
  const ctx = useContext(HubEditContext);
  if (!ctx) throw new Error('useHubEdit must be used within HubEditProvider');
  return ctx;
};
