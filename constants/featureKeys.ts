// BigTopa feature key constants — single source of truth for all feature gating.
//
// This is also the adapter surface for Doerfy's EntitlementService integration.
// When Doerfy's Feature Registry is integrated, only this file and getQuotaCount
// need BigTopa-specific values. All component gating stays on FEATURE_KEYS.*
// constants — zero component changes required at migration time.

export const FEATURE_KEYS = {
  // Shop module
  MOD_SHOP:               'mod_shop',
  SHOP_PRODUCTS_QUOTA:    'shop_products_quota',  // max active products in hub catalog
  SHOP_CAMPAIGNS_QUOTA:   'shop_campaigns_quota', // max campaigns
  SHOP_POD_ENABLED:       'shop_pod_enabled',     // Printify/POD products
  SHOP_DIGITAL_ENABLED:   'shop_digital_enabled', // digital download products

  // Photo Album module
  MOD_PHOTO_ALBUM:        'mod_photo_album',
  ALBUM_ADD_PHOTOS:       'album_add_photos',
  ALBUM_CREATE_GALLERY:   'album_create_gallery',

  // Other modules (add as features are built)
  MOD_MEETUPS:            'mod_meetups',
  MOD_MARKETING:          'mod_marketing',
  MOD_MONETIZATION:       'mod_monetization',
  MOD_TICKETING:          'mod_ticketing',
} as const;

export type FeatureKey = (typeof FEATURE_KEYS)[keyof typeof FEATURE_KEYS];
