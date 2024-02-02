import { gql } from "@type/gql";

export const GET_USER = gql(`
  query User {
    getUserInfo {
      userId {
        _id
        displayName
        email
        firstName
        image
        lastName
      }
      roleType
    }
  }
`);

export const UPDATE_USER = gql(`
  mutation UpdateUser($input: EditUser!) {
    updateUser(input: $input)
  }
`);
