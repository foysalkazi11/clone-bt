import { gql } from "@type";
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

gql(`
  fragment MessageFragment on Message {
    _id
    space
    content
    createdAt
    senderInfo {
      _id
      displayName
      image
    }
    files {
      _id
      name
      url
      image
      hash
      size
      downloadUrl
    }
    parentId
    isPinned
    totalReplies
    link {
      _id
      name
      url
      image
      hash
      size
      downloadUrl
      platform {
        name
        favicon
      }
    }
    spaceInfo {
      slug
      name
      spaceType
    }
    roomInfo {
      name
      slug
    }
    siblingMessage {
      senderInfo {
        displayName
      }
    }
    emojis {
      ...EmojiFragment
    }
    blogs {
      slug
      title
      images
      description
      author {
        displayName
        image
      }
    }
    inheritance @client{
      source
      link
      breadcrumb
    }
  }
  fragment Message on Message {
    ...MessageFragment
    replies {
      ...MessageFragment
    }
  }
`);

gql(`
  fragment EmojiFragment on Emoji {
    name
    emoji
    emojiCode
    image
    skinTone
    userList {
      userId {
        _id
        displayName
      }
    }
  }
`);
