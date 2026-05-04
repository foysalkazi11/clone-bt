export type FeaturedCardType = 'JOIN' | 'RSVP' | 'SHOP' | 'ANNOUNCEMENT';

export interface FeaturedCard {
  _id: string;
  spaceId: string;
  tenantId: string;
  cardType: FeaturedCardType;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  targetId?: string;
  targetUrl?: string;
  isActive: boolean;
  displayOrder: number;
  dismissible: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFeaturedCardInput {
  spaceId: string;
  tenantId: string;
  cardType: FeaturedCardType;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  targetId?: string;
  targetUrl?: string;
  isActive?: boolean;
  displayOrder?: number;
  dismissible?: boolean;
}

export interface UpdateFeaturedCardInput {
  cardType?: FeaturedCardType;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  targetId?: string;
  targetUrl?: string;
  isActive?: boolean;
  displayOrder?: number;
  dismissible?: boolean;
}
