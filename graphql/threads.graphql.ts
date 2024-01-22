import { gql } from "@type/gql";

gql(`
  fragment Message on Message {
    _id: _sk
    content
    createdAt
    senderId
    spaceId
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
  }
`);

gql(`
  fragment UserMessage on UserMessage {
    _id: _sk
    content
    createdAt
    senderId
    spaceId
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
  }
`);

export const GET_DIRECT_MESSAGES = gql(`
  query DirectMessages($input: UserQueryMessageInput) {
    listMessagesForUser(input: $input) {
      items {
        ...Message
      }
      nextToken
    }
  }
`);

export const POST_DIRECT_MESSAGE = gql(`
  mutation PostDirectMessage($input: UserMessageInput) {
    createUserMessage(input: $input) {
      ...UserMessage
    }
  }
`);

export const SUBSCRIBE_DIRECT_MESSAGE = gql(`
  subscription SubscribeDirectMessage($spaceId: ID, $senderId: String, $receiverId: String) {
    onCreateUserMessage(spaceId: $spaceId, senderId: $senderId, receiverId: $receiverId) {
      ...UserMessage
    }
  }
`);
