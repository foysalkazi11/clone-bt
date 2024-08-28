import { gql } from "@type/gql";

gql(`
  fragment Conversation on Message {
    _id
    plainContent
    senderId
    senderInfo {
      displayName
    }
    receiverId
    receiverInfo {
      displayName
    }
    createdAt
  }
`);

export const GET_CONVERSATION = gql(`
  query DirectConversation($input: ChatUsersQueryInput!) {
    listChatsUsers(input: $input) {
      participants {
        ...Conversation
      }
      otherUsers
      nextToken
    }
  }
`);

export const SUBSCRIBE_CONVERSATION = gql(`
  subscription OnDirectMessage($tenantId: String!, $receiverId: String!) {
    onUserMessageCreatedByParticipant(
      tenantId: $tenantId
      receiverId: $receiverId
    ) {
      ...Conversation
    }
  }
`);
