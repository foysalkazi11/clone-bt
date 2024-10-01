import { gql } from "@type";

//NEEDSREFACTOR
export const SAVE_MESSAGE = gql(`
  mutation TogglePinMessage($messageId: String!) {
  togglePinMessage(messageId: $messageId)
}
`);

export const GET_SAVED_MESSAGES = gql(`
  query SavedMessages($input: PinQueryInput!) {
    listPinMessages(input: $input) {
      items {
        _id
        content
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
