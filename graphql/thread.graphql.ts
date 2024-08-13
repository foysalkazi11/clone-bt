import { gql } from "@type";
import "./fragments/message.fragment";

export const GET_SPACE_MESSAGES = gql(`
  query SpaceMessage(
    $space: String!
    $user: String
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $messageId: String
    $room: String
    $receiver: String
    $mediaId: String
  ) {
    listMessagesForSpace(
      input: {
        limit: 20
        order: $order
        space: $space
        userId: $user
        nextToken: $nextToken
        prevToken: $prevToken
        messageId: $messageId
        room: $room
        receiverId: $receiver
        mediaId: $mediaId
      }
    ) {
      nextToken
      prevToken
      isFirstPage 
      items {
        ...Message
      }
    
    }
  }
`);

//  mediaInfo {
//     media {
//          name
//         url
//         type
//         image
//         mediaType
//         hash
//         title: name
//         thumbnail
//         downloadUrl
//         location
//         size
//         customThumbnail
//     }
//   }

//NEEDSREFACTOR
// export const GET_REPLIES = gql(`
//   query Replies($input: ReplyMessageInput!) {
//     listMessagesForSpace(input: $input) {
//       ...Message
//     }
//   }
// `);

export const SUBSCRIBE_SPACE_MESSAGE = gql(`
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

//NEEDSREFACTOR
export const DELETE_POST = gql(`
  mutation DeleteAMessage($messageId: String!) {
    deleteAMessage(messageId: $messageId)
  }
`);

export const REACT_POST = gql(`
  mutation ToggleReaction($input: AddEmojiInput!) {
    toggleReaction: addEmojis(input: $input)
  }
`);
