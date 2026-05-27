import type { HubRowHeight } from 'types/hub.types';

export const ROW_HEIGHT_MAP: Record<HubRowHeight, string> = {
  auto: '',
  compact: 'max-h-[240px]',
  standard: 'h-[360px]',
  tall: 'h-[520px]',
  full: 'h-[720px]',
  fill: 'flex-1 min-h-0',
};

export const ROW_HEIGHT_LABELS: Record<HubRowHeight, string> = {
  auto: 'Auto',
  compact: 'Compact',
  standard: 'Standard',
  tall: 'Tall',
  full: 'Full',
  fill: 'Fill Panel',
};
