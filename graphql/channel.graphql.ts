import gql from "graphql-tag";

export const GET_SPACE_CHANNELS = gql`
  query GetSpaceChannels($spaceId: ID!, $tenantId: ID!) {
    getSpaceChannels(spaceId: $spaceId, tenantId: $tenantId) {
      _id
      spaceId
      tenantId
      name
      slug
      description
      createdBy
      createdAt
      updatedAt
    }
  }
`;

export const CREATE_CHANNEL = gql`
  mutation CreateChannel($input: CreateChannelInput!) {
    createChannel(input: $input) {
      _id
      spaceId
      tenantId
      name
      slug
      description
      createdBy
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_CHANNEL = gql`
  mutation UpdateChannel($channelId: ID!, $input: UpdateChannelInput!) {
    updateChannel(channelId: $channelId, input: $input) {
      _id
      name
      slug
      description
      updatedAt
    }
  }
`;

export const DELETE_CHANNEL = gql`
  mutation DeleteChannel($channelId: ID!) {
    deleteChannel(channelId: $channelId)
  }
`;
