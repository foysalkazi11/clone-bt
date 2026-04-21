import gql from "graphql-tag";
import { parse } from "graphql";

// Note: parse() is used throughout this file to bypass Apollo codegen validation for fields
// not yet registered in the local schema. All fields listed here are live in AppSync.

// --- Product Queries ---

export const GET_HUB_PRODUCTS = parse(`
  query GetHubProducts($tenantId: String!, $status: String) {
    getHubProducts(tenantId: $tenantId, status: $status) {
      _id
      tenantId
      name
      description
      images
      basePrice
      fulfillmentType
      status
      variants {
        id
        label
        sku
        price
        inventory
        printifyVariantId
        isAvailable
      }
      category
      tags
      totalInventory
      printifyProductId
      printifyShopId
      assignedSpaces
      spaceAssignments {
        spaceId
        isVisible
      }
      campaignCount
      pickupAvailable
      createdAt
      updatedAt
    }
  }
`);

export const GET_SPACE_PRODUCTS = parse(`
  query GetSpaceProducts($spaceId: String!, $eventId: String, $adminMode: Boolean) {
    getSpaceProducts(spaceId: $spaceId, eventId: $eventId, adminMode: $adminMode) {
      _id
      tenantId
      name
      description
      images
      basePrice
      fulfillmentType
      status
      variants {
        id
        label
        sku
        price
        inventory
        printifyVariantId
        isAvailable
      }
      category
      tags
      totalInventory
      printifyProductId
      assignedSpaces
      spaceAssignments {
        spaceId
        isVisible
      }
      campaignCount
      pickupAvailable
      createdAt
      updatedAt
    }
  }
`);

// --- Product Mutations ---

export const CREATE_PRODUCT = gql(`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      _id
      tenantId
      name
      description
      images
      basePrice
      fulfillmentType
      status
      variants {
        id
        label
        sku
        price
        inventory
        printifyVariantId
        isAvailable
      }
      category
      tags
      totalInventory
      printifyProductId
      printifyShopId
      assignedSpaces
      pickupAvailable
      shippingRate
      createdAt
      updatedAt
    }
  }
`);

export const UPDATE_PRODUCT = gql(`
  mutation UpdateProduct($id: String!, $input: UpdateProductInput!) {
    updateProduct(id: $id, input: $input) {
      _id
      name
      description
      images
      basePrice
      fulfillmentType
      status
      variants {
        id
        label
        sku
        price
        inventory
        printifyVariantId
        isAvailable
      }
      category
      tags
      totalInventory
      assignedSpaces
      pickupAvailable
      shippingRate
      updatedAt
    }
  }
`);

export const ARCHIVE_PRODUCT = gql(`
  mutation ArchiveProduct($id: String!) {
    archiveProduct(id: $id) {
      _id
      status
      updatedAt
    }
  }
`);

export const DELETE_PRODUCT = gql(`
  mutation DeleteProduct($id: String!) {
    deleteProduct(id: $id) {
      _id
    }
  }
`);

export const ASSIGN_PRODUCT_TO_SPACES = gql(`
  mutation AssignProductToSpaces($productId: String!, $spaceIds: [String!]!) {
    assignProductToSpaces(productId: $productId, spaceIds: $spaceIds) {
      _id
      assignedSpaces
      updatedAt
    }
  }
`);

// --- Campaign Queries ---

// getCampaign — not in AppSync schema yet; use parse() to bypass codegen validation
export const GET_CAMPAIGN = parse(`
  query GetCampaign($campaignId: String!) {
    getCampaign(campaignId: $campaignId) {
      _id
      tenantId
      spaceId
      name
      description
      productIds
      products {
        productId
        isVisible
      }
      discounts {
        scope
        productId
        type
        value
      }
      startDate
      endDate
      isActive
      isPublished
      sourceContext {
        level
        contextId
        contextLabel
      }
      createdAt
      updatedAt
    }
  }
`);

export const GET_SPACE_CAMPAIGNS = parse(`
  query GetSpaceCampaigns($spaceId: String!) {
    getSpaceCampaigns(spaceId: $spaceId) {
      _id
      tenantId
      spaceId
      name
      description
      productIds
      products {
        productId
        isVisible
      }
      stripProductImages
      discounts {
        scope
        productId
        type
        value
      }
      startDate
      endDate
      isActive
      isPublished
      sourceContext {
        level
        contextId
        contextLabel
      }
      deployments {
        _id
        channel
        channelId
        channelLabel
        deployedAt
      }
      createdAt
      updatedAt
    }
  }
`);

export const GET_HUB_CAMPAIGNS = parse(`
  query GetHubCampaigns($tenantId: String!) {
    getHubCampaigns(tenantId: $tenantId) {
      _id
      tenantId
      spaceId
      name
      description
      productIds
      products {
        productId
        isVisible
      }
      stripProductImages
      discounts {
        scope
        productId
        type
        value
      }
      startDate
      endDate
      isActive
      isPublished
      sourceContext {
        level
        contextId
        contextLabel
      }
      deployments {
        _id
        channel
        channelId
        channelLabel
        deployedAt
      }
      createdAt
      updatedAt
    }
  }
`);

// --- Campaign Mutations ---

export const CREATE_CAMPAIGN = gql(`
  mutation CreateCampaign($input: CreateCampaignInput!) {
    createCampaign(input: $input) {
      _id
      tenantId
      spaceId
      name
      description
      productIds
      discounts {
        scope
        productId
        type
        value
      }
      startDate
      endDate
      isActive
      isPublished
      createdAt
      updatedAt
    }
  }
`);

export const UPDATE_CAMPAIGN = gql(`
  mutation UpdateCampaign($id: String!, $input: UpdateCampaignInput!) {
    updateCampaign(id: $id, input: $input) {
      _id
      name
      description
      productIds
      discounts {
        scope
        productId
        type
        value
      }
      startDate
      endDate
      isActive
      isPublished
      updatedAt
    }
  }
`);

export const DELETE_CAMPAIGN = gql(`
  mutation DeleteCampaign($id: String!) {
    deleteCampaign(id: $id) {
      _id
    }
  }
`);

// --- Per-context visibility mutations (Priority 25) ---

export const SET_CAMPAIGN_PRODUCT_VISIBILITY = parse(`
  mutation SetCampaignProductVisibility($campaignId: String!, $productId: String!, $isVisible: Boolean!) {
    setCampaignProductVisibility(campaignId: $campaignId, productId: $productId, isVisible: $isVisible) {
      _id
      products {
        productId
        isVisible
      }
    }
  }
`);

export const SET_PRODUCT_SPACE_VISIBILITY = parse(`
  mutation SetProductSpaceVisibility($productId: String!, $spaceId: String!, $isVisible: Boolean!) {
    setProductSpaceVisibility(productId: $productId, spaceId: $spaceId, isVisible: $isVisible) {
      _id
      spaceAssignments {
        spaceId
        isVisible
      }
    }
  }
`);

export const UPDATE_SPACE_PRODUCTS = parse(`
  mutation UpdateSpaceProducts($spaceId: String!, $products: [SpaceProductInput!]!) {
    updateSpaceProducts(spaceId: $spaceId, products: $products) {
      spaceId
      products {
        productId
        isVisible
      }
    }
  }
`);

export const PUBLISH_CAMPAIGN = gql(`
  mutation PublishCampaign($id: String!, $channel: String!, $channelId: String) {
    publishCampaign(id: $id, channel: $channel, channelId: $channelId) {
      _id
      isPublished
      deployments {
        _id
        channel
        channelId
        channelLabel
        deployedAt
      }
      updatedAt
    }
  }
`);

// --- Order Mutations ---

/**
 * Pre-creates an Order as 'pending' alongside a Stripe PaymentIntent.
 * Called from the REST route (create-payment-intent), not directly from the frontend.
 * Order status transitions via Stripe webhook: pending → confirmed | failed.
 */
export const CREATE_ORDER = gql(`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      clientSecret
      paymentIntentId
      orderId
    }
  }
`);

/**
 * Called from Stripe webhook after payment_intent.succeeded or payment_intent.payment_failed.
 * Order was pre-created as 'pending' — webhook only updates status, never creates.
 */
export const UPDATE_ORDER_STATUS = gql(`
  mutation UpdateOrderStatus($orderId: String!, $status: String!) {
    updateOrderStatus(orderId: $orderId, status: $status) {
      _id
      status
      confirmedAt
      fulfillmentStatus
    }
  }
`);

/**
 * Called from useShopCheckout after Stripe payment confirmation.
 * Returns orderId and current fulfillment status for the confirmation screen.
 */
export const CONFIRM_ORDER_GLOBAL = gql(`
  mutation ConfirmOrderGlobal($paymentIntentId: String!) {
    confirmOrderGlobal(paymentIntentId: $paymentIntentId) {
      orderId
      status
      fulfillmentStatus
      items {
        type
        productName
        variantLabel
        fulfillmentType
        quantity
        unitPrice
        subtotal
      }
    }
  }
`);

// --- Order Queries ---

export const GET_HUB_ORDERS = gql(`
  query GetHubOrders($tenantId: String!, $status: String, $fulfillmentStatus: String) {
    getHubOrders(tenantId: $tenantId, status: $status, fulfillmentStatus: $fulfillmentStatus) {
      _id
      paymentIntentId
      tenantId
      spaceId
      spaceEventId
      items {
        id
        type
        productName
        variantLabel
        fulfillmentType
        quantity
        unitPrice
        subtotal
      }
      subtotal
      attendeeInfo {
        name
        email
      }
      status
      fulfillmentStatus
      createdAt
      confirmedAt
      printifyOrderId
    }
  }
`);

export const GET_ORDER_DETAIL = gql(`
  query GetOrderDetail($orderId: String!) {
    getOrderDetail(orderId: $orderId) {
      _id
      paymentIntentId
      tenantId
      spaceId
      spaceEventId
      items {
        id
        type
        ticketTierId
        ticketTierName
        productId
        productName
        variantId
        variantLabel
        fulfillmentType
        printifyProductId
        printifyVariantId
        quantity
        unitPrice
        subtotal
      }
      subtotal
      platformFee
      shippingAddress {
        name
        line1
        line2
        city
        state
        zip
        country
      }
      attendeeInfo {
        name
        email
      }
      status
      fulfillmentStatus
      createdAt
      confirmedAt
      printifyOrderId
    }
  }
`);

// --- Printify Mutations ---

export const CONNECT_PRINTIFY = gql(`
  mutation ConnectPrintify($tenantId: String!, $apiKey: String!, $shopId: String!) {
    connectPrintify(tenantId: $tenantId, apiKey: $apiKey, shopId: $shopId)
  }
`);

export const IMPORT_PRINTIFY_PRODUCTS = gql(`
  mutation ImportPrintifyProducts($tenantId: String!, $spaceId: String, $printifyProductIds: [String!]!) {
    importPrintifyProducts(tenantId: $tenantId, spaceId: $spaceId, printifyProductIds: $printifyProductIds) {
      _id
      name
      fulfillmentType
      status
      images
      basePrice
      variants {
        id
        label
        price
        isAvailable
      }
    }
  }
`);

export const TRIGGER_PRINTIFY_ORDER = gql(`
  mutation TriggerPrintifyOrder($orderId: String!) {
    triggerPrintifyOrder(orderId: $orderId)
  }
`);

// --- Printify Queries ---

export const GET_PRINTIFY_SHOPS = gql(`
  query GetPrintifyShops($tenantId: String!) {
    getPrintifyShops(tenantId: $tenantId) {
      id
      title
    }
  }
`);

export const GET_PRINTIFY_CATALOG = gql(`
  query GetPrintifyCatalog($tenantId: String!, $shopId: String!, $page: Int, $limit: Int) {
    getPrintifyCatalog(tenantId: $tenantId, shopId: $shopId, page: $page, limit: $limit) {
      printifyProductId
      title
      description
      images
      variants {
        printifyVariantId
        title
        price
      }
    }
  }
`);

// --- Campaign Attribution (Track 4) ---

export const RECORD_CAMPAIGN_VIEW = gql(`
  mutation RecordCampaignView($input: RecordCampaignViewInput!) {
    recordCampaignView(input: $input) {
      campaignId
      sourceType
      createdAt
    }
  }
`);

export const GET_CAMPAIGN_VIEWS = gql(`
  query GetCampaignViews($campaignId: String!) {
    getCampaignViews(campaignId: $campaignId) {
      campaignId
      userId
      sourceType
      sourceId
      ref
      createdAt
    }
  }
`);
