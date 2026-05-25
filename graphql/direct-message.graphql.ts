import { gql } from "@type/gql";

gql(`
  fragment Chat on ChatInfo {
    chatUserName
    chatLogo
    userList {
      _id
      displayName
      email
    }
  }
  fragment Conversation on ChatData {
    _id
    chatId
    senderId
    chatInfo {
      ...Chat
    }
    plainContent
    createdAt
  }
`);

gql(`
  fragment SubscriptionDirectMessage on Message {
    _id
    content
    createdAt
    plainContent
    files {
      ...Content
    }
    links {
      ...Content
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
      image
    }
    inviteInfo {
      status
      inviteType
    }
    tenantId
    parentId
    totalReplies
    chatId
    adminSenderInfo {
      _id
      displayName
      lastName
      firstName
      image
    }
    meetInfo {
      ...MeetupFragment
    }
    inheritance @client {
      source
      link
      breadcrumb
    }
  }
  fragment DirectMessageFragment on Message {
    _id
    content
    createdAt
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
      image
    }
    inviteInfo {
      status
      inviteType
    }
    tenantId
    parentId
    totalReplies
    chatId
    chatInfo {
      ...Chat
    }
    adminSenderInfo {
      _id
      displayName
      lastName
      firstName
      image
    }
    inheritance @client {
      source
      link
      breadcrumb
    }
  }
  fragment DirectMessage on Message {
    ...DirectMessageFragment
    replies {
      ...DirectMessageFragment
    }
  }
`);

export const GET_CONVERSATION = gql(`
  query DirectConversations($input: ChatUsersQueryInput!) {
    listChatData(input: $input) {
      nextToken
      participants {
        ...Conversation
      }
    }
  }
`);

export const SUBSCRIBE_CONVERSATION = gql(`
  subscription OnCreateDirectMessages(
    $tenantId: String!
    $receiverId: String!
  ) {
    onCreateDirectMessages(tenantId: $tenantId, receiverId: $receiverId) {
      ...Conversation
    }
  }
`);

export const GET_ADMIN_STREAM = gql(`
  query AdminMessage(
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $space: String!
    $room: String
    $chatId: String
    $parentId: String
    $filter: AdminMessageFilter
  ) {
    listAdminMessages(
      input: {
        adminMessageFilter: $filter
        spaceMessageInput: {
          limit: 20
          order: $order
          space: $space
          room: $room
          nextToken: $nextToken
          prevToken: $prevToken
          chatId: $chatId
          parentId: $parentId
        }
      }
    ) {
      isFirstPage
      chatId
      nextToken
      prevToken
      items {
        ...DirectMessage
      }
    }
  }
`);

export const GET_MESSAGE_STREAM = gql(`
  query DirectMessage(
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $space: String!
    $room: String
    $chatId: String
    $messageId: String
    $mediaId: String
    $parentId: String
    $blogId: String
    $isAdminList: Boolean
  ) {
    listDirectMessagesForAUser(
      input: {
        limit: 20
        order: $order
        space: $space
        nextToken: $nextToken
        prevToken: $prevToken
        messageId: $messageId
        room: $room
        chatId: $chatId
        mediaId: $mediaId
        parentId: $parentId
        blogId: $blogId
        isAdminList: $isAdminList
      }
    ) {
      isFirstPage
      chatId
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

export const SUBSCRIBE_TO_DIRECT_MESSAGE = gql(`
  subscription OnDirectMessage($tenantId: String!, $chatId: String!) {
    onUserMessageCreatedByParticipant(tenantId: $tenantId, chatId: $chatId) {
      ...SubscriptionDirectMessage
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

export const GET_CHAT_USERS = gql(`
  query ChatUsers($chatId: String!) {
    getAChatInfo(chatId: $chatId) {
      userList {
        _id
        firstName
        lastName
        email
        displayName
      }
    }
  }
`);

export const START_CONVERSATION = gql(`
  mutation StartChat($input: CreateNewChatInput!) {
    createNewChat(input: $input)
  }
`);

export const CHECK_CONVERSATION_EXISTENCE = gql(`
  query CheckConversationStatus($userIds: [String!]!) {
    checkExistenceOfAChat(userIds: $userIds)
  }
`);
