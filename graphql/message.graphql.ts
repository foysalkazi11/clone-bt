import { gql } from "@type/gql";
// import "./fragments/message.fragment";

gql(`
  fragment Message on Message {
    _id
    content
    createdAt
    senderProfile {
      _id
      displayName
      image
    }
    images {
      hash
      url
    }
    parentId
    isPinned
    totalReplies
    replies {
      _id
      content
      createdAt
      senderProfile {
        _id
        displayName
        image
      }
      images {
        hash
        url
      }
      parentId
    }
  }
`);

export const GET_DIRECT_MESSAGES = gql(`
  query DirectMessages($input: UserQueryMessageInput!) {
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
  subscription SubscribeDirectMessage($senderId: String!, $receiverId: String!, $space: String!) {
    onCreateUserMessage(senderId: $senderId, receiverId: $receiverId, space: $space) {
      ...Message
    }
  }
`);

export const GET_CONVERSATION = gql(`
  query Conversations($space: String!, $nextToken: String!) {
    listChatsUsers(input: { space: $space, limit: 10, nextToken: $nextToken }) {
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
