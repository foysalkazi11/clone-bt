import { gql } from "@type";

export const EMOJI_FRAGMENT = gql(`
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

export const MESSAGE_FRAGMENT = gql(`
  fragment MessageFragment on Message {
    _id
    space
    content
    createdAt
    senderProfile {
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
    siblingMessage {
      senderProfile {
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
  }
  fragment Message on Message {
    ...MessageFragment
    replies {
      ...MessageFragment
    }
  }
`);
