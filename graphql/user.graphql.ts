import { User } from "./../partials/atoms/Forms/textfield/Textfield.stories";
import { gql } from "@type/gql";

export const GET_USER = gql(`
  query User($userId: String) {
    getUserInfo(userId: $userId) {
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
      postCount
      phoneNumber
      title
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
  mutation CreateInvite($input: [NewInviteInput!]!) {
    createNewInvite(input: $input)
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

export const REMOVE_USERS = gql(`
mutation RemoveUsers($input: RemoveUsersInput!) {
  removeUsers(input: $input)
}
`);

export const GET_USER_NAME = gql(`
  query UserName($userId: String) {
    getUserInfo(userId: $userId) {
      firstName
      lastName
    }
  }
`);
