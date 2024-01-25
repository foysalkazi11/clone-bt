import { gql } from "@type";
// import "./fragments/message.fragment";

gql(`
  fragment Message on Message {
    _id
    content
    createdAt
    senderId
    senderProfile {
      displayName
      firstName
      image
      lastName
    }
    images {
      hash
      url
    }
    space
  }
`);

export const GET_SPACE_MESSAGES = gql(`
  query SpaceMessage($spaceId: String!, $nextToken: String!) {
    listMessagesForSpace(input: {limit: 25, space: $spaceId, nextToken: $nextToken}) {
      items {
        ...Message
      }
      nextToken
    }
  }
`);

export const SUBCRIBE_SPACE_MESSAGE = gql(`
  subscription SubscribeSpaceMessage($spaceId: String!) {
    onCreateMessageBySpaceId(space: $spaceId) {
      ...Message
    }
  }
`);

export const POST_SPACE_MESSAGE = gql(`
  mutation PostSpaceMessage($input: MessageInput) {
    createMessage(input: $input) {
      ...Message
    }
  }
`);
