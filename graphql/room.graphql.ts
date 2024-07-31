import { gql } from "@type";
import "./fragments/message.fragment";

export const ROOM_FRAGMENT = gql(`
  fragment Room on SpaceRoomPopulated {
    _id
    slug
    name
    description
    spaceId {
      slug
      spaceType
    }
  }
`);

export const ROOM_FRAGMENT_DETAILS = gql(`
  fragment RoomDetails on SpaceRoomPopulated {
     _id
      slug
      name
      description
      isPrivate
    roomImage {
      hash
      url
    }
    discoveryImage
    spaceId {
      slug
      spaceType
    }
  }
`);

export const GET_ALL_ROOMS = gql(`
  query GetAllRooms($input: GetAllSpaceRoomInput!) {
    getAllSpaceRooms(input: $input) {
      ...Room
    }
  }
`);

export const GET_ROOM = gql(`
  query GetSpaceRoomById($input: GetSpaceRoomByIdInput!) {
    getSpaceRoomById(input: $input) {
      ...RoomDetails
    }
  }
`);
export const EDIT_ROOM = gql(`
 mutation EditASpaceRoom($input: EditSpaceRoom!) {
  editASpaceRoom(input: $input) {
      ...RoomDetails
    }
  }
`);
export const GET_A_ROOM_PARTICIPANTS = gql(`
 query GetARoomParticipants($input: GetSpaceRoomByIdInput!) {
  getSpaceRoomById(input: $input) {
    members {
      userId {
        displayName
        email
        firstName
        image
        lastName
        location
        phoneNumber
        role
        timeZone
      }
      email
      roleType
      timeZone
    }
  }
}
`);

export const CREATE_ROOM = gql(`
  mutation CreateRoom($data: CreateNewSpaceRoom!) {
    createNewSpaceRoom(input: $data) {
      ...Room
    }
  }
`);

/****************
 * Invite Page *
 ******************/
// export const INVITE_TO_ROOM = gql(`
//   mutation InviteRoom($data: SpaceInviteInput!) {
//     createSpaceInvite(input: $data) {
//       user {
//         _id
//         displayName
//         image
//         firstName
//         lastName
//         email
//       }
//       hasAccepted
//     }
//   }
// `);

// export const GET_ROOM_INVITES = gql(`
//   query GetRoomInvites($room: ID!) {
//     getSpaceInviteInfo(spaceRoomId: $room) {
//       inviteTo {
//         user {
//           _id
//           displayName
//           image
//           firstName
//           lastName
//           email
//         }
//         hasAccepted
//       }
//       _id
//     }
//   }
// `);

export const GET_ROOM_THREAD = gql(`
  query ListMessagesForRoom($input: RoomMessageInput!) {
  listMessagesForRoom(input: $input) {
    roomInfo {
      name
    }
    items {
      ...Message
    }
    nextToken
  }
}
`);
