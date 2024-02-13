import { gql } from "@type";

gql(`

`);

export const GET_SPACE_MEMBERS = gql(`
  query GetAllMembers($spaceId: String!, $page: Float!) {
    getAllMembersOfASpace(input: { spaceId: $spaceId, page: $page, limit: 2 }) {
      users {
        member: userId {
          _id
          image
          firstName
          lastName
          email
          displayName
        }
        roleType
      }
      total
    }
  }
`);
