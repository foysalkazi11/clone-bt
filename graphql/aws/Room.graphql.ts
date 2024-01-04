import { gql } from "@type/aws/gql";

gql(`
  fragment RoomMessage on Message {
    _id
    content
    createdAt
    ownerEmail
    spaceId
    owner {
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

export const GET_ROOM_THREAD = gql(`
  query GetRoomThreads($roomId: ID!, $spaceId: ID!, $nextToken: String!) {
    listMessagesForRoom(limit: 12, roomId: $roomId, spaceId: $spaceId, nextToken: $nextToken) {
      nextToken
      room {
        name
        _id
      }
      space {
        _id
        name
      }
      items {
        ...RoomMessage
      }
    }
  }
`);

export const POST_ROOM_THREAD = gql(`
  mutation PostRoomFeed($spaceId: ID!, $message: String!, $email: String!, $roomId: ID!) {
    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, roomId: $roomId }) {
      ...RoomMessage
    }
  }
`);
