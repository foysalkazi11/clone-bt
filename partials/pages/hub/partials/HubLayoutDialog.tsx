'use client';

import React, { useCallback, useId, useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useMutation } from '@apollo/client';
import { SAVE_HUB_LAYOUT } from 'graphql/hub.graphql';
import { useHubLayout } from 'hooks/api/useHubLayout';
import { useSpace } from 'context/Space.context';
import { useTenant } from 'context/Tenant.context';
import type {
  HubFeatureType,
  HubLayoutBlock,
  HubLayoutRow,
  HubRowHeight,
} from 'types/hub.types';
import { ROW_HEIGHT_LABELS } from 'utils/layoutHeightPresets';
import styles from './HubLayoutDialog.module.scss';

// ── Block catalog ─────────────────────────────────────────────────────────────

const BLOCK_CATALOG: { type: HubFeatureType; label: string; bg: string }[] = [
  { type: 'activity-feed',       label: 'Activity Feed',      bg: '#4CAF50' },
  { type: 'featured-cards',      label: 'Featured Cards',     bg: '#FF9800' },
  { type: 'participants',        label: 'Participants',        bg: '#2196F3' },
  { type: 'channels',            label: 'Channels',           bg: '#9C27B0' },
  { type: 'meetups',             label: 'Meetups',            bg: '#F44336' },
  { type: 'shelves',             label: 'Shelves',            bg: '#795548' },
  { type: 'recent-messages',     label: 'Recent Messages',    bg: '#607D8B' },
  { type: 'popular-discussions', label: 'Discussions',        bg: '#00BCD4' },
  { type: 'blogs',               label: 'Blogs',              bg: '#8BC34A' },
  { type: 'photos',              label: 'Photos',             bg: '#E91E63' },
  { type: 'shop-products',       label: 'Shop',               bg: '#FF5722' },
  { type: 'campaigns',           label: 'Campaigns',          bg: '#3F51B5' },
  { type: 'recent-rooms',        label: 'Recent Rooms',       bg: '#009688' },
  { type: 'recent-spaces',       label: 'Recent Spaces',      bg: '#673AB7' },
  { type: 'events',              label: 'Events',             bg: '#FFC107' },
  { type: 'members-spotlight',   label: 'Members Spotlight',  bg: '#F06292' },
  { type: 'tasks',               label: 'Tasks',              bg: '#26A69A' },
  { type: 'notes',               label: 'Notes',              bg: '#78909C' },
];

const HEIGHT_OPTIONS: HubRowHeight[] = ['auto', 'compact', 'standard', 'tall', 'full', 'fill'];

// ── Sortable row ──────────────────────────────────────────────────────────────

interface SortableDialogRowProps {
  row: HubLayoutRow;
  onRemoveBlock: (rowId: string, blockId: string) => void;
  onSetHeight: (rowId: string, height: HubRowHeight) => void;
}

const SortableDialogRow = ({
  row,
  onRemoveBlock,
  onSetHeight,
}: SortableDialogRowProps): React.ReactElement => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: row.id,
  });

  return (
    <div
      ref={setNodeRef}
      className={styles.row}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
    >
      <button
        className={styles.row__handle}
        aria-label="Drag to reorder"
        {...attributes}
        {...listeners}
      >
        ⠿
      </button>

      <div className={styles.row__body}>
        <div className={styles.row__blocks}>
          {row.blocks.length === 0 ? (
            <span className={styles.row__empty}>Empty row</span>
          ) : (
            row.blocks.map((block) => {
              const meta = BLOCK_CATALOG.find((c) => c.type === block.type);
              return (
                <div
                  key={block.id}
                  className={styles.block}
                  style={{ borderColor: meta?.bg ?? '#ccc' }}
                >
                  <span
                    className={styles.block__dot}
                    style={{ backgroundColor: meta?.bg ?? '#ccc' }}
                  />
                  <span className={styles.block__label}>{meta?.label ?? block.type}</span>
                  <button
                    aria-label={`Remove ${meta?.label ?? block.type}`}
                    className={styles.block__remove}
                    onClick={() => onRemoveBlock(row.id, block.id)}
                  >
                    ×
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className={styles.row__heights}>
          <span className={styles.row__heightLabel}>Height:</span>
          {HEIGHT_OPTIONS.map((h) => (
            <button
              key={h}
              className={`${styles.row__heightBtn} ${row.height === h || (!row.height && h === 'auto') ? styles['row__heightBtn--active'] : ''}`}
              onClick={() => onSetHeight(row.id, h)}
            >
              {ROW_HEIGHT_LABELS[h]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Dialog ────────────────────────────────────────────────────────────────────

interface HubLayoutDialogProps {
  onClose: () => void;
}

const HubLayoutDialog = ({ onClose }: HubLayoutDialogProps): React.ReactElement => {
  const { centerLayout, rightLayout } = useHubLayout();
  const { id: spaceId } = useSpace();
  const { id: tenantId } = useTenant();

  const [centerRows, setCenterRows] = useState<HubLayoutRow[]>(() =>
    centerLayout.rows.map((r) => ({ ...r, blocks: [...r.blocks] })),
  );
  const [rightRows, setRightRows] = useState<HubLayoutRow[]>(() =>
    rightLayout.rows.map((r) => ({ ...r, blocks: [...r.blocks] })),
  );
  const [paletteTarget, setPaletteTarget] = useState<'center' | 'right'>('center');

  const [saveMutation, { loading: isSaving }] = useMutation(SAVE_HUB_LAYOUT);
  const centerUid = useId();
  const rightUid = useId();

  const sensors = useSensors(useSensor(PointerSensor));

  // ── Row operations ──────────────────────────────────────────────────────────

  const makeDragEnd = useCallback(
    (setter: React.Dispatch<React.SetStateAction<HubLayoutRow[]>>) =>
      (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;
        setter((prev) => {
          const rows = [...prev];
          const from = rows.findIndex((r) => r.id === active.id);
          const to = rows.findIndex((r) => r.id === over.id);
          if (from === -1 || to === -1) return prev;
          const [moved] = rows.splice(from, 1);
          rows.splice(to, 0, moved);
          return rows;
        });
      },
    [],
  );

  const handleCenterDragEnd = useCallback(makeDragEnd(setCenterRows), [makeDragEnd]);
  const handleRightDragEnd = useCallback(makeDragEnd(setRightRows), [makeDragEnd]);

  const removeBlock = useCallback((rowId: string, blockId: string) => {
    const setter = rowId.startsWith('rrow-') ? setRightRows : setCenterRows;
    setter((prev) =>
      prev
        .map((r) =>
          r.id === rowId ? { ...r, blocks: r.blocks.filter((b) => b.id !== blockId) } : r,
        )
        .filter((r) => r.blocks.length > 0),
    );
  }, []);

  const setRowHeight = useCallback((rowId: string, height: HubRowHeight) => {
    const setter = rowId.startsWith('rrow-') ? setRightRows : setCenterRows;
    setter((prev) => prev.map((r) => (r.id === rowId ? { ...r, height } : r)));
  }, []);

  const addBlock = useCallback(
    (type: HubFeatureType) => {
      const newBlock: HubLayoutBlock = {
        id: `block-${type}-${Date.now()}`,
        type,
        style: paletteTarget === 'right' ? 'panel' : 'section',
      };
      if (paletteTarget === 'right') {
        const newRow: HubLayoutRow = {
          id: `rrow-${Date.now()}`,
          blocks: [newBlock],
          ratio: '1',
          height: 'compact',
        };
        setRightRows((prev) => [...prev, newRow]);
      } else {
        const newRow: HubLayoutRow = {
          id: `row-${Date.now()}`,
          blocks: [newBlock],
          ratio: '1',
          height: 'auto',
        };
        setCenterRows((prev) => [...prev, newRow]);
      }
    },
    [paletteTarget],
  );

  // ── Save ────────────────────────────────────────────────────────────────────

  const handleSave = useCallback(async () => {
    const serializeRow = (row: HubLayoutRow) => ({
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
    });

    await saveMutation({
      variables: {
        spaceId,
        tenantId,
        layout: {
          rows: [...centerRows, ...rightRows].map(serializeRow),
        },
      },
    });
    onClose();
  }, [saveMutation, spaceId, tenantId, centerRows, rightRows, onClose]);

  const centerRowIds = centerRows.map((r) => r.id);
  const rightRowIds = rightRows.map((r) => r.id);

  return (
    <div className={styles.overlay} role="dialog" aria-modal aria-label="Edit Homepage Layout">
      <div className={styles.dialog}>
        {/* Header */}
        <div className={styles.dialog__header}>
          <h2 className={styles.dialog__title}>Edit Homepage Layout</h2>
          <button aria-label="Close" className={styles.dialog__close} onClick={onClose}>
            ×
          </button>
        </div>

        {/* Body */}
        <div className={styles.dialog__body}>
          {/* Layout editor */}
          <div className={styles.editor}>
            {/* Center panel section */}
            <div className={styles.section}>
              <div className={styles.section__header}>
                <span className={styles.section__title}>Center Panel</span>
              </div>
              <DndContext
                id={centerUid}
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleCenterDragEnd}
              >
                <SortableContext items={centerRowIds} strategy={verticalListSortingStrategy}>
                  <div className={styles.editor__rows}>
                    {centerRows.map((row) => (
                      <SortableDialogRow
                        key={row.id}
                        row={row}
                        onRemoveBlock={removeBlock}
                        onSetHeight={setRowHeight}
                      />
                    ))}
                    {centerRows.length === 0 && (
                      <div className={styles.editor__empty}>
                        Click a block on the right to add it to the center panel.
                      </div>
                    )}
                  </div>
                </SortableContext>
              </DndContext>
            </div>

            {/* Right panel section */}
            <div className={styles.section}>
              <div className={styles.section__header}>
                <span className={styles.section__title}>Right Panel</span>
              </div>
              <DndContext
                id={rightUid}
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleRightDragEnd}
              >
                <SortableContext items={rightRowIds} strategy={verticalListSortingStrategy}>
                  <div className={styles.editor__rows}>
                    {rightRows.map((row) => (
                      <SortableDialogRow
                        key={row.id}
                        row={row}
                        onRemoveBlock={removeBlock}
                        onSetHeight={setRowHeight}
                      />
                    ))}
                    {rightRows.length === 0 && (
                      <div className={styles.editor__empty}>
                        Switch to Right and click a block to add it to the sidebar.
                      </div>
                    )}
                  </div>
                </SortableContext>
              </DndContext>
            </div>
          </div>

          {/* Block palette */}
          <div className={styles.palette}>
            {/* Target toggle */}
            <div className={styles.palette__target}>
              <button
                className={`${styles.palette__targetBtn} ${paletteTarget === 'center' ? styles['palette__targetBtn--active'] : ''}`}
                onClick={() => setPaletteTarget('center')}
              >
                Center
              </button>
              <button
                className={`${styles.palette__targetBtn} ${paletteTarget === 'right' ? styles['palette__targetBtn--active'] : ''}`}
                onClick={() => setPaletteTarget('right')}
              >
                Right
              </button>
            </div>

            <p className={styles.palette__heading}>Available Blocks</p>
            <div className={styles.palette__grid}>
              {BLOCK_CATALOG.map(({ type, label, bg }) => (
                <button
                  key={type}
                  className={styles.palette__item}
                  onClick={() => addBlock(type)}
                  title={`Add ${label} to ${paletteTarget} panel`}
                >
                  <span className={styles.palette__icon} style={{ backgroundColor: bg }} />
                  <span className={styles.palette__label}>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.dialog__footer}>
          <button className={styles.btn} onClick={onClose}>
            Cancel
          </button>
          <button
            className={`${styles.btn} ${styles['btn--primary']}`}
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? 'Saving…' : 'Save Layout'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HubLayoutDialog;
