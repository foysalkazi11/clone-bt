export type ProductFulfillmentType = 'SELF' | 'PRINTIFY' | 'DIGITAL';
export type ProductStatus = 'DRAFT' | 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

export interface CampaignProduct {
  productId: string;
  isVisible: boolean;
}

export interface SpaceProductAssignment {
  spaceId: string;
  isVisible: boolean;
}

export interface ProductVariant {
  id: string;
  label: string;             // "Large / Black"
  sku?: string;
  price: number;             // cents
  inventory?: number;        // undefined = unlimited (POD or digital)
  printifyVariantId?: number;
  isAvailable: boolean;
}

export interface Product {
  _id: string;
  tenantId: string;
  name: string;
  description?: string;
  images: string[];
  basePrice: number;         // cents
  fulfillmentType: ProductFulfillmentType;
  status: ProductStatus;
  variants: ProductVariant[];
  category?: string;
  tags?: string[];
  totalInventory?: number;   // physical only
  printifyProductId?: string;
  printifyShopId?: string;
  assignedSpaces: string[];
  spaceAssignments?: SpaceProductAssignment[];  // per-space visibility; populated by admin queries
  campaignCount?: number;      // computed by API — count of campaigns this product appears in
  pickupAvailable?: boolean;   // SELF only — buyer can choose pickup vs ship at checkout
  shippingRate?: number;        // SELF only — flat shipping cost in cents (backend field pending)
  createdAt: string;
  updatedAt: string;
}

export interface CampaignDiscount {
  scope: 'group' | 'product';
  productId?: string;        // required when scope = 'product'
  type: 'percent' | 'fixed';
  value: number;             // percent: 0-100, fixed: cents
}

export type CampaignContextLevel = 'hub' | 'space' | 'room' | 'meetup';
export type CampaignDeploymentChannel = 'stream' | 'email' | 'landing_page' | 'room' | 'meetup' | 'external';

export interface CampaignSourceContext {
  level: CampaignContextLevel;
  contextId: string;         // spaceId | roomId | meetupId
  contextLabel?: string;     // "Family Reunion Space"
}

export interface CampaignDeployment {
  _id: string;
  channel: CampaignDeploymentChannel;
  channelId?: string;        // emailId, landingPageId, roomId, meetupId
  channelLabel?: string;     // "Welcome Email", "Hub Stream"
  deployedAt: string;
  // Phase 2+ (requires Marketing module):
  orderCount?: number;       // attributed orders from this deployment
  revenue?: number;          // attributed revenue (cents)
}

export interface ShopCampaign {
  _id: string;
  tenantId: string;
  spaceId: string | null;                 // null = hub-wide campaign (all spaces)
  sourceContext?: CampaignSourceContext;  // where campaign was created
  deployments?: CampaignDeployment[];    // channels deployed to; MVP: record channel+deployedAt
  name: string;
  description?: string;
  productIds: string[];
  products?: CampaignProduct[];    // per-product visibility; superset of productIds
  discounts: CampaignDiscount[];
  startDate?: string;        // ISO — undefined = always visible
  endDate?: string;          // ISO — undefined = always visible
  isActive: boolean;
  isPublished: boolean;      // true = can be pinned to stream / shared as rich link
  stripProductImages?: string[]; // first 5 product primary images — populated by list resolvers
  // Campaign URL: /[tenant]/shop/campaign/[id]
  // Attribution:  /[tenant]/shop/campaign/[id]?ref=[deploymentId]
  createdAt: string;
  updatedAt: string;
}
