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
      location
      description
      timeZone
    }
  }
`);

export const CHECK_USER_EXISTENCE = gql(`
  query IdentifyUser($input: CheckUserExistenceInput!) {
    checkUserExistence(input: $input)
  }
`);

export const UPDATE_USER = gql(`
  mutation UpdateUser($input: EditUser!) {
    updateUser(input: $input)
  }
`);

export const INVITE_USER = gql(`
  mutation TenantInvite($input: InviteInput!) {
    createInvite(input: $input)
  }
`);

export const CREATE_USER = gql(`
  mutation CreateTenantUser($input: CreateUserInput!) {
    createNewUser(input: $input)
  }
`);

export const GET_SPACE_ROLE = gql(`
  query SpaceRole($spaceId: String!) {
    getMySpaceRole(spaceId: $spaceId)
  }
`);
