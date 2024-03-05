import { gql } from "@type";
import "./fragments/message.fragment";
import { Message as MessageType } from "@type/graphql";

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
      _id
      content
      createdAt
      hasReply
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

export const optCreateMessage = (message: Partial<MessageType>) => {
  return {
    _id: "SPACE^^1706702329205^^000000207696c54d2647393d",
    content: "",
    createdAt: "1706702329205",
    senderProfile: {
      _id: "UNKNOWN_ID",
      displayName: "Unknown",
      image: "",
      __typename: "UserProfile",
    },
    images: [],
    spaceInfo: {
      name: "Unknown Space",
      __typename: "BasicSpace",
    },
    parentId: "",
    replies: [],
    __typename: "Message",
    ...message,
  } as MessageType;
};
