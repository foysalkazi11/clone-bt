import { gql } from "@type";

export const MESSAGE_FRAGMENT = gql(`
  fragment Message on Message {
    _id
    space
    content
    createdAt
    senderProfile {
      _id
      displayName
      image
    }
    images {
      hash
      url
    }
    parentId
    isPinned
    totalReplies
    replies {
      _id
      content
      createdAt
      senderProfile {
        _id
        displayName
        image
      }
      images {
        hash
        url
      }
      parentId
    }
  }
`);
