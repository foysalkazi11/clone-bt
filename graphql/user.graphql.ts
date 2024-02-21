import { gql } from "@type/gql";

export const GET_USER = gql(`
  query User {
    getUserInfo {
      _id
      displayName
      email
      firstName
      image
      lastName
      role
    }
  }
`);

export const CHECK_USER_EXISTENCE = gql(`
  query Query($input: CheckUserExistenceInput!) {
    checkUserExistence(input: $input)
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

export const CREATE_USER = gql(`
  mutation CreateTenantUser($input: CreateUserInput!) {
    createNewUser(input: $input)
  }
`);
