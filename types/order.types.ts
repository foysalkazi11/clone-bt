// Unified Order model — single source of truth for all purchases:
// tickets, donations, and products.

export interface OrderItem {
  id: string;
  type: 'ticket' | 'donation' | 'product';

  // Ticket fields
  ticketTierId?: string;
  ticketTierName?: string;

  // Donation fields
  donorMessage?: string;

  // Product fields
  productId?: string;
  productName?: string;
  variantId?: string;
  variantLabel?: string;          // "Large / Black"
  fulfillmentType?: 'self' | 'printify' | 'digital';
  printifyProductId?: string;
  printifyVariantId?: number;

  // Common
  quantity: number;
  unitPrice: number;              // cents
  subtotal: number;               // cents
}

export interface ShippingAddress {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;                // ISO 3166-1 alpha-2, default 'US'
}

export type OrderStatus = 'pending' | 'confirmed' | 'failed' | 'refunded';
export type FulfillmentStatus = 'unfulfilled' | 'partial' | 'fulfilled';

export interface Order {
  _id: string;
  paymentIntentId: string;
  tenantId: string;
  spaceId?: string;
  spaceEventId?: string;
  items: OrderItem[];
  subtotal: number;               // cents
  platformFee: number;            // cents — optional, Phase 2
  shippingAddress?: ShippingAddress;
  attendeeInfo: { name: string; email: string };
  status: OrderStatus;
  fulfillmentStatus: FulfillmentStatus;
  createdAt: string;
  confirmedAt?: string;
  printifyOrderId?: string;
}
