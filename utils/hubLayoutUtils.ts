import type { HubLayout, HubLayoutRow } from 'types/hub.types';

export const ratioPresets: Record<number, string[]> = {
  1: ['1'],
  2: ['1|1', '2|1', '1|2'],
  3: ['1|1|1', '2|1|1', '1|2|1', '1|1|2'],
};

export const getAllowedRatios = (row: HubLayoutRow): string[] =>
  ratioPresets[row.blocks.length] ?? ['1'];

export const getGridColumns = (ratio: string): string =>
  ratio
    .split('|')
    .map((p) => `${p}fr`)
    .join(' ');

export const updateRowRatios = (layout: HubLayout): void => {
  layout.rows.forEach((row) => {
    const count = row.blocks.length;
    const allowed = ratioPresets[count] ?? ['1'];
    if (!allowed.includes(row.ratio)) row.ratio = allowed[0];
    if (count === 1) row.blocks[0].span = 3;
    else if (count === 2) row.blocks.forEach((b) => (b.span = 1.5));
    else if (count === 3) row.blocks.forEach((b) => (b.span = 1));
  });
};

export const cleanupEmptyRows = (layout: HubLayout): void => {
  layout.rows = layout.rows.filter(
    (row, i) => row.blocks.length > 0 || i === layout.rows.length - 1,
  );
  const last = layout.rows[layout.rows.length - 1];
  if (last?.blocks.length > 0) {
    layout.rows.push({ id: `row-${Date.now()}`, blocks: [], ratio: '1' });
  }
};
