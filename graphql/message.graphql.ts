import { gql } from "@type/gql";

gql(`
  fragment DirectMessage on Message {
    _id
    content
    createdAt
    senderProfile {
      _id
      displayName
      image
    }
    receiverProfile {
      _id
      displayName
      image
    }
    images {
      hash
      url
    }
    files {
      name
      type
      url
    }
    link {
      title: name
      image
      description
      link
      platform {
        name
        favicon
      }
    }
    isPinned
    space
    receiverId
    senderId
    emojis {
      ...EmojiFragment
    }

  }
`);

gql(`
  fragment Participant on ChatParticipant {
    message {
      content
      createdAt
      receiverId
      senderId
    }
    user: userProfile {
      _id
      displayName
      image
    }
    space
    targetUserId
  }
`);

export const GET_DIRECT_MESSAGES = gql(`
  query DirectMessages($limit: Int!, $space: String!, $receiverId: ID!, $nextToken: String) {
    listMessagesForUser(input: { limit: $limit, space: $space, receiverId: $receiverId, nextToken: $nextToken }) {
      items {
        ...DirectMessage
      }
      nextToken
    }
  }
`);

export const POST_DIRECT_MESSAGE = gql(`
  mutation PostDirectMessage($input: UserMessageInput) {
    createUserMessage(input: $input) {
      ...DirectMessage
    }
  }
`);

export const SUBSCRIBE_DIRECT_MESSAGE = gql(`
  subscription OnDirectMessageList($senderId: String!, $receiverId: String!, $space: String!) {
    onCreateUserMessage(senderId: $senderId, receiverId: $receiverId, space: $space) {
      ...DirectMessage
    }
  }
`);

export const GET_CONVERSATION = gql(`
  query Conversations($space: String!, $nextToken: String) {
    listChatsUsers(input: { space: $space, limit: 10, nextToken: $nextToken }) {
      nextToken
      participants {
        ...Participant
      }
    }
  }
`);

export const SUBSCRIBE_CONVERSATION = gql(`
  subscription OnDirectMessage($space: String!, $targetUserId: String!) {
    onUserMessageCreatedByParticipant(space: $space, targetUserId: $targetUserId) {
      ...Participant
    }
  }
`);
export const SEARCH_MESSAGE = gql(`
  query SearchMessage($input: SearchContextInput!) {
  listSearchContext(input: $input) {
    items {
      _id
      content
      createdAt
      senderProfile {
        _id
        firstName
        lastName
        displayName
        image
        
      }
    }
  }
}
`);
