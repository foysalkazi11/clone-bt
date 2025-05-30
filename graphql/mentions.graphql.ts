import { gql } from "@type";

gql(`
  fragment Mention on MentionedMessages {
    _id
    content
    senderInfo {
      _id
      displayName
      image
    }
    space
    spaceInfo {
      name
    }
    targetUserId
    createdAt
  }
`);

export const GET_MENTIONS = gql(`
  query Mentions($input: MentionsQueryInput!) {
    listMentions(input: $input) {
      items {
        ...Mention
      }
    }
  }
`);

export const GET_MENTION_SUGGESTION = gql(`
  query GetUserMentionList($input: MentionListFilter!) {
    getUserMentionList(input: $input) {
      _id
      displayName
      firstName
      lastName
      email
      image
      isInMeet
      disabled
    }
  }
`);

export const SUBSCRIBE_MENTION = gql(`
  subscription OnMention($space: String!, $targetUserId: String!) {
    onCreateMessageMentioned(space: $space, targetUserId: $targetUserId) {
      ...Mention
    }
  }
`);
