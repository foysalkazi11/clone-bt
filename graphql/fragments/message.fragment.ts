import { gql } from "@type";

export const MESSAGE_FRAGMENT = gql(`
  fragment Message on Message {
    _id
    content
    createdAt
    senderId
    senderProfile {
      displayName
      firstName
      image
      lastName
    }
    images {
      hash
      url
    }
    space
    parentId
    replies {
      _id
      content
      createdAt
      senderId
      senderProfile {
        displayName
        firstName
        image
        lastName
      }
      images {
        hash
        url
      }
      space
      parentId
    }
  }
`);
