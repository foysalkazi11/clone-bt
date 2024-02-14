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

export const CHECK_USER_EXISTENCE = gql(`
  query CheckUser($email: String!) {
    checkUserExistence(email: $email) {
      _id
      tenantId {
        tenantId
      }
    }
  }
`);

export const ADD_USER_TO_TENANT = gql(`
  mutation createNewTenantUser($input: CreateNewTenantUserInput!) {
    createNewTenantUser(input: $input)
  }
`);

export const UPDATE_USER = gql(`
  mutation UpdateUser($input: EditUser!) {
    updateUser(input: $input)
  }
`);

export const INVITE_USER = gql(`
  mutation createInviteForTenant($input: [InviteInput!]!) {
    createInvite(input: $input)
  }
`);
