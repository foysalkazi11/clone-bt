import { gql } from "@type";
import "./fragments/message.fragment";

export const GET_SPACE_MESSAGES = gql(`
  query SpaceMessage($space: String!, $user: String, $nextToken: String) {
    listMessagesForSpace(input: { limit: 50, space: $space, userId: $user, nextToken: $nextToken }) {
      nextToken
      items {
        ...Message
        replies {
          ...Message
        }
      }
    }
  }
`);

export const GET_REPLIES = gql(`
  query Replies($input: ReplyMessageInput!) {
    listReplyMessages(input: $input) {
      ...Message
    }
  }
`);

export const SUBCRIBE_SPACE_MESSAGE = gql(`
  subscription OnSpaceMessage($space: String!) {
    onCreateMessageBySpaceId(space: $space) {
      ...Message
    }
  }
`);

export const POST_THREAD = gql(`
  mutation PostSpaceMessage($input: MessageInput) {
    createMessage(input: $input) {
      ...Message
    }
  }
`);
