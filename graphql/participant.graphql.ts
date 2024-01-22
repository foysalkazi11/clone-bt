import { gql } from "@type";

gql(`

`);

export const GET_SPACE_MEMBERS = gql(`
  query GetAllMembers($spaceId: String!, $page: Float!) {
    getAllMembersOfASpace(input: { spaceId: $spaceId, page: $page, limit: 5 }) {
      users {
        member: userId {
          _id
          image {
            url
            hash
          }
          firstName
          lastName
          email
          displayName
        }
      }
      total
    }
  }
`);
