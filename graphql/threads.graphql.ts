import { gql } from "@type/gql";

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
      ...Message
    }
  }
`);

export const SUBSCRIBE_DIRECT_MESSAGE = gql(`
  subscription SubscribeDirectMessage($senderId: String, $receiverId: String, $space: String) {
    onCreateUserMessage(senderId: $senderId, receiverId: $receiverId, space: $space) {
      ...Message
    }
  }
`);

export const GET_CONVERSATION = gql(`
  query Conversations {
    listChatsUsers(input: { space: "professional", limit: 10, nextToken: "" }) {
      nextToken
      participants {
        message {
          content
          createdAt
          receiverId
          senderId
        }
        user: userProfile {
          _id
          displayName
          firstName
          image
          lastName
        }
      }
    }
  }
`);
