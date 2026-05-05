import type { HubLayout } from 'types/hub.types';

export const DEFAULT_HUB_LAYOUT: HubLayout = {
  rows: [
    {
      id: 'row-featured',
      blocks: [{ id: 'block-featured-cards', type: 'featured-cards', style: 'section' }],
      ratio: '1',
      height: 'compact',
    },
    {
      id: 'row-feed',
      blocks: [{ id: 'block-activity-feed', type: 'activity-feed', style: 'section' }],
      ratio: '1',
      height: 'fill',
    },
  ],
};

export const DEFAULT_HUB_RIGHT_LAYOUT: HubLayout = {
  rows: [
    {
      id: 'rrow-participants',
      blocks: [{ id: 'rblock-participants', type: 'participants', style: 'panel' }],
      ratio: '1',
      height: 'compact',
    },
    {
      id: 'rrow-channels',
      blocks: [{ id: 'rblock-channels', type: 'channels', style: 'panel' }],
      ratio: '1',
      height: 'compact',
    },
    {
      id: 'rrow-shelves',
      blocks: [{ id: 'rblock-shelves', type: 'shelves', style: 'panel' }],
      ratio: '1',
      height: 'standard',
    },
  ],
};
