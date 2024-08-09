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
    spaceInfo {
      name
    }
    targetUserId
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
  query SearchMessage(
    $space: String!
    $user: String
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $messageId: String
    $room: String
    $receiver: String
    $searchTerm: String,
      $fileType: String,
      $userId: String,
      $mediaType: MediaTypeEnum
  ) {
    listMessagesForSpace(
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
        filter: {
      searchTerm: $searchTerm,
      fileType: $fileType,
      userId: $userId,
      mediaType: $mediaType
    }
      }
    ) {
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
