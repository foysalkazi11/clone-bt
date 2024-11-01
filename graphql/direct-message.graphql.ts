import { gql } from "@type/gql";

gql(`
  fragment Chat on ChatInfo {
    chatUserName
    chatLogo
    userList {
      _id
      displayName
    }
  }
`);

gql(`
  fragment Conversation on Message {
    _id
    chatId
    plainContent
    senderId
    senderInfo {
      _id
      displayName
      lastName
      firstName
    }
    receiverId
    receiverInfo {
      _id
      displayName
      lastName
      firstName
    }
    createdAt
  }
`);

gql(`
  fragment DirectMessageFragment on Message {
    createdAt
    _id
    content
    plainContent
    files {
      ...Content
    }
    links {
      ...Content
    }
    meetInfo {
     ...MeetupFragment
    }
    replySiblingParentId {
      senderInfo {
        displayName
      lastName
      firstName
      }
    }
    emojis {
      ...EmojiFragment
    }
    senderId
    senderInfo {
      _id
     displayName
      lastName
      firstName
    }
    receiverId
    receiverInfo {
      _id
      displayName
      lastName
      firstName
    }
    tenantId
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

export const GET_DIRECT_MESSAGE = gql(`
  query DirectConversations($input: ChatUsersQueryInput!) {
    listChatData(input: $input) {
      nextToken
      participants {
        _id
        chatId
        senderId
        chatInfo {
          ...Chat
        }
        plainContent
        createdAt
      }
    }
  }
`);

export const SUBSCRIBE_CONVERSATION = gql(`
  subscription OnDirectMessage(
    $tenantId: String!
    $receiverId: String!
    $chatId: String!
  ) {
    onUserMessageCreatedByParticipant(tenantId: $tenantId, chatId: $chatId) {
      ...DirectMessage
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
    $chatId: String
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
        chatId: $chatId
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
  mutation PostDirectMessage($input: MessageInput) {
    createDirectMessage(input: $input) {
      ...DirectMessage
    }
  }
`);

export const GET_CHAT_INFO = gql(`
  query ChatDetails($chatId: String!) {
    getAChatInfo(chatId: $chatId) {
      ...Chat
    }
  }
`);

export const START_CONVERSATION = gql(`
  mutation StartConversation($userIds: [String!]!) {
    createNewChat(userIds: $userIds)
  }
`);
