export type HubFeatureType =
  | 'activity-feed'
  | 'featured-cards'
  | 'participants'
  | 'channels'
  | 'meetups'
  | 'shelves'
  | 'recent-messages'
  | 'popular-discussions'
  | 'blogs'
  | 'photos'
  | 'shop-products'
  | 'campaigns'
  | 'recent-rooms'
  | 'recent-spaces'
  | 'events'
  | 'members-spotlight'
  | 'tasks'
  | 'notes';

export type HubRowHeight = 'auto' | 'compact' | 'standard' | 'tall' | 'full' | 'fill';

export type HubBlockStyle = 'panel' | 'section';

export interface HubLayoutBlock {
  id: string;
  type: HubFeatureType;
  viewMode?: string;
  style?: HubBlockStyle;
  span?: number;
}

export interface HubLayoutRow {
  id: string;
  blocks: HubLayoutBlock[];
  ratio: string;
  height?: HubRowHeight;
}

export interface HubLayout {
  rows: HubLayoutRow[];
}
