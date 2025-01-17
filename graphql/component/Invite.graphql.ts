import { gql } from "@type";

gql(`
  fragment UserBasic on UserProfile {
    _id
    displayName
    firstName
    email
    lastName
    role
  }
`);

export const GET_INVITE_SUGGESTIONS = gql(`
  query GetUserAndGroupData($input: MentionListFilter!) {
    getUserAndGroupData(input: $input) {
      _id
      isGroup
      name
      firstName
      lastName
    }
  }
`);

// export const GET_MEMBERS = gql(`
//   query UserSuggestion($input: UsersForSpaceInviteListInput!) {
//     getUsersForSpaceInviteList(input: $input) {
//       ...UserBasic
//     }
//   }
// `);

// export const VIEW_USERS_WITHIN_GROUP = gql(`
//   query GroupMemberList($input: ViewGroupItemsInput!) {
//     viewItemsInAUserGroup(input: $input) {
//       users {
//         ...UserBasic
//       }
//     }
//   }
// `);
