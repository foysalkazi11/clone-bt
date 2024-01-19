import { gql } from "@type";

export const ROOM_FRAGMENT = gql(`
  fragment Room on SpaceRoom {
    _id
    name
    description
  }
`);

export const GET_ALL_ROOMS = gql(`
  query GetAllRooms($spaceId: ID!) {
    getAllSpaceRooms(spaceId: $spaceId) {
      _id
      name
      description
    }
  }
`);
export const CREATE_ROOM = gql(`
  mutation CreateRoom($data: CreateNewSpaceRoom!) {
    createNewSpaceRoom(input: $data) {
      _id
    }
  }
`);

/****************
 * Invite Page *
 ******************/
export const INVITE_TO_ROOM = gql(`
  mutation InviteRoom($data: SpaceInviteInput!) {
    createSpaceInvite(input: $data) {
      user {
        _id
        displayName
        image {
          hash
          url
        }
        firstName
        lastName
        email
      }
      hasAccepted
    }
  }
`);

export const GET_ROOM_INVITES = gql(`
  query GetRoomInvites($room: ID!) {
    getSpaceInviteInfo(spaceRoomId: $room) {
      inviteTo {
        user {
          _id
          displayName
          image {
            hash
            url
          }
          firstName
          lastName
          email
        }
        hasAccepted
      }
      _id
    }
  }
`);
