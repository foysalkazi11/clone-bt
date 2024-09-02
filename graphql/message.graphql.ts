import { gql } from "@type/gql";

gql(`
  fragment ChatParticipant on Message {
    content
    createdAt
    receiverInfo {
      _id
      displayName
      image
    }
    spaceInfo {
      name
    }
    _id
  }
`);

export const GET_CONVERSATION = gql(`
  query Conversations($space: String!, $nextToken: String) {
    listChatsUsers(input: { space: $space, limit: 10, nextToken: $nextToken }) {
      nextToken
      participants {
        ...ChatParticipant
      }
    }
  }
`);

// export const SUBSCRIBE_CONVERSATION = gql(`
//   subscription OnDirectMessage($tenantId: String!, $receiverId: String!) {
//     onUserMessageCreatedByParticipant(
//       tenantId: $tenantId
//       receiverId: $receiverId
//     ) {
//       ...ChatParticipant
//     }
//   }
// `);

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
    $searchTerm: String
    $fileType: String
    $userId: String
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
          searchTerm: $searchTerm
          fileType: $fileType
          userId: $userId
          mediaType: $mediaType
        }
      }
    ) {
      items {
        _id
        content
        createdAt
        senderInfo {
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
