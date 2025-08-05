import { gql } from "@type";

gql(`

`);

export const GET_SPACE_MEMBERS = gql(`
  query GetAllMembers(
    $spaceId: String!
    $page: Float!
    $roomId: String
    $searchTerm: String
    $sortBy: FileBundleSortEnum
    $chatId: String
    $meetId: String
    $status: OnlineStatusEnum
  ) {
    getAllMembersOfASpace(
      input: {
        spaceId: $spaceId
        page: $page
        roomId: $roomId
        limit: 10
        filter: { searchTerm: $searchTerm, onlineStatus: $status }
        sortBy: $sortBy
        chatId: $chatId
        meetId: $meetId
      }
    ) {
      users {
        member: userId {
          _id
          image
          firstName
          lastName
          email
          displayName
          phoneNumber
          location
          timeZone
          createdAt
          isInMeet
          
        }
        roleType
        postCount
        isSupervisor
      }
      total
    }
  }
`);

export const GET_ALL_MEMBERS = gql(`
  query Members($input: GetAllMembersOfASpaceInput!) {
    getAllUsers:getAllMembersOfASpace(input: $input) {
      users {
        member: userId {
          _id
          image
          firstName
          lastName
          email
          displayName
           location
        timeZone
          phoneNumber
          createdAt
          role
        }
      }
      total
    }
  }
`);

export const GET_USER_SPECIFIC_POST = gql(`
  query UserMessages(
    $space: String!
    $room: String
    $user: String
    $nextToken: String
  ) {
    listSingleUserMessages(
      input: {
        limit: 50
        space: $space
        room: $room
        userId: $user
        nextToken: $nextToken
      }
    ) {
      nextToken
      prevToken
      items {
        ...Message
      }
    }
  }
`);

export const GET_REQUESTING_PARTICIPANTS = gql(`
  query Requests($input: GetInviteInfoInput!) {
    getInviteInfo(input: $input) {
      invites {
        id: _id
        createdAt
        userId {
          firstName
          lastName
          displayName
          _id
        }
        role
        inviteType
        status
        seen
        spaceId {
          _id
          name
          slug
          spaceType
        }
        roomId {
          _id
          name
          slug
        }
        meetId {
          _id
          name
        }
        mediaVersion {
          _id
          mediaInfo {
            _id
            name
          }
        }
        shelfVersion {
          _id
          archiveInfo {
            archiveName
            _id
          }
        }
      }
      total
    }
  }
`);
