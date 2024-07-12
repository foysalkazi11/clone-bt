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
  ) {
    getAllMembersOfASpace(
      input: {
        spaceId: $spaceId
        page: $page
        roomId: $roomId
        limit: 50
        filter: { searchTerm: $searchTerm }
        sortBy: $sortBy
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
          location
          timeZone
        }
        roleType
        postCount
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
