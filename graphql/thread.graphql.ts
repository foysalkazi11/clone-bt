import { gql } from "@type";
import "./fragments/message.fragment";

export const GET_SPACE_MESSAGES = gql(`
  query SpaceMessage($space: String!, $user: String, $nextToken: String) {
    listMessagesForSpace(input: { limit: 50, space: $space, userId: $user, nextToken: $nextToken }) {
      nextToken
      items {
        ...Message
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

export const CREATE_POST = gql(`
  mutation CreatePost($input: MessageInput) {
    createMessage(input: $input) {
      ...Message
    }
  }
`);

export const EDIT_POST = gql(`
  mutation EditPost($input: EditMessageInput!) {
    editAMessage(input: $input) {
      ...Message
    }
  }
`);

export const DELETE_POST = gql(`
  mutation DeletePost($input: PinMessageInput!) {
    deleteAMessage(input: $input)
  }
`);

export const REACT_POST = gql(`
  mutation ToggleReaction($input: AddEmojiInput!) {
    toggleReaction: addEmojis(input: $input)
  }
`);

export const PERFORMANCE = gql(`
  mutation m {
    DONT_USE_THIS
  }
`);
