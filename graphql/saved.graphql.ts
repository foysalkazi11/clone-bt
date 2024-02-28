import { gql } from "@type";

export const SAVE_MESSAGE = gql(`
  mutation SaveMessage($input: PinMessageInput) {
    togglePinMessage(input: $input)
  }
`);

export const GET_SAVED_MESSAGES = gql(`
  query SavedMessages($input: PinQueryInput!) {
    listPinMessages(input: $input) {
      items {
        _id
        content
        roomInfo {
          _id
          name
        }
        senderInfo {
          _id
          displayName
          image
        }
      }
      nextToken
    }
  }
`);
