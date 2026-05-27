import gql from "graphql-tag";

export const GET_HUB_FEATURED_CARDS = gql`
  query GetHubFeaturedCards($spaceId: ID!, $tenantId: ID!, $userId: ID!) {
    getHubFeaturedCards(spaceId: $spaceId, tenantId: $tenantId, userId: $userId) {
      _id
      spaceId
      tenantId
      cardType
      title
      subtitle
      ctaLabel
      targetId
      targetUrl
      isActive
      displayOrder
      dismissible
      createdAt
      updatedAt
    }
  }
`;

export const CREATE_FEATURED_CARD = gql`
  mutation CreateFeaturedCard($input: CreateFeaturedCardInput!) {
    createFeaturedCard(input: $input) {
      _id
      spaceId
      tenantId
      cardType
      title
      subtitle
      ctaLabel
      targetId
      targetUrl
      isActive
      displayOrder
      dismissible
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_FEATURED_CARD = gql`
  mutation UpdateFeaturedCard($cardId: ID!, $input: UpdateFeaturedCardInput!) {
    updateFeaturedCard(cardId: $cardId, input: $input) {
      _id
      cardType
      title
      subtitle
      ctaLabel
      targetId
      targetUrl
      isActive
      displayOrder
      dismissible
      updatedAt
    }
  }
`;

export const DELETE_FEATURED_CARD = gql`
  mutation DeleteFeaturedCard($cardId: ID!) {
    deleteFeaturedCard(cardId: $cardId)
  }
`;

export const DISMISS_FEATURED_CARD = gql`
  mutation DismissFeaturedCard($cardId: ID!, $userId: ID!) {
    dismissFeaturedCard(cardId: $cardId, userId: $userId)
  }
`;
