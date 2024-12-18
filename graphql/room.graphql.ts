import { gql } from "@type";

export const ROOM_FRAGMENT = gql(`
  fragment Room on SpaceRoomPopulated {
    _id
    slug
    name
    description
    spaceId {
      slug
      spaceType
      discoveryImage
    }
    accessStatus
    participantCount
    hubSettingInfo {
      settings {
        spaceAccess
      }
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
    roomAccess
    hubSettingInfo {
      settings {
        spaceAccess
      }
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

export const DELETE_ROOM = gql(`
  mutation DeleteSpaceRoom($input: GetSpaceRoomByIdInput!) {
    deleteSpaceRoom(input: $input)
  }
`);
