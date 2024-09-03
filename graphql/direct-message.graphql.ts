import { gql } from "@type/gql";

gql(`
  fragment Conversation on Message {
    _id
    plainContent
    senderId
    senderInfo {
      displayName
    }
    receiverId
    receiverInfo {
      displayName
    }
    createdAt
  }
`);

gql(`
  fragment DirectMessageFragment on Message {
    createdAt
    _id
    content
    files {
      ...Content
    }
    link {
      ...Content
    }
    siblingMessage {
      senderInfo {
        displayName
      }
    }
    emojis {
      ...EmojiFragment
    }
    senderInfo {
      _id
      displayName
      image
    }
    tenantId
    receiverId
    parentId
    totalReplies
  }
  fragment DirectMessage on Message {
    ...DirectMessageFragment
    replies {
      ...DirectMessageFragment
    }
  }
`);

export const GET_CONVERSATION = gql(`
  query DirectConversation($input: ChatUsersQueryInput!) {
    listChatsUsers(input: $input) {
      participants {
        ...Conversation
      }
      otherUsers
      nextToken
    }
  }
`);

export const SUBSCRIBE_CONVERSATION = gql(`
  subscription OnDirectMessage($tenantId: String!, $receiverId: String!) {
    onUserMessageCreatedByParticipant(
      tenantId: $tenantId
      receiverId: $receiverId
    ) {
      ...Conversation
      tenantId
    }
  }
`);

export const GET_MESSAGE_STREAM = gql(`
  query DirectMessage(
    $space: String!
    $user: String
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $messageId: String
    $room: String
    $receiver: String
    $mediaId: String
    $parentId: String
    $blogId: String
  ) {
    listDirectMessagesForAUser(
      input: {
        limit: 20
        order: $order
        space: $space
        userId: $user
        nextToken: $nextToken
        prevToken: $prevToken
        messageId: $messageId
        room: $room
        receiverId: $receiver
        mediaId: $mediaId
        parentId: $parentId
        blogId: $blogId
      }
    ) {
      isFirstPage
      nextToken
      prevToken
      items {
        ...DirectMessage
      }
    }
  }
`);

export const CREATE_DIRECT_MESSAGE = gql(`
  mutation MyMutation($input: MessageInput) {
    createDirectMessage(input: $input) {
      ...DirectMessage
    }
  }
`);
