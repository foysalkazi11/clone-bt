import { gql } from "@type/aws/gql";

gql(`
  fragment Message on Message {
    _id
    content
    createdAt
    ownerEmail
    spaceId
    owner {
      displayName
      firstName
      image
      lastName
    }
    images {
      hash
      url
    }
  }
`);

export const GET_SPACE_MESSAGES = gql(`
  query GetSpaceMessages($spaceId: ID!, $nextToken: String!) {
    listMessagesForSpace(limit: 25, spaceId: $spaceId, nextToken: $nextToken) {
      items {
        ...Message
      }
      nextToken
    }
  }
`);

export const SUBCRIBE_SPACE_MESSAGE = gql(`
  subscription OnMessagePost($spaceId: ID!) {
    onCreateMessageBySpaceId(spaceId: $spaceId) {
      ...Message
    }
  }
`);

export const POST_SPACE_MESSAGE = gql(`
  mutation PostFeed($spaceId: ID!, $message: String!, $email: String!, $images: [ImageInput]) {
    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, images: $images }) {
      ...Message
    }
  }
`);
