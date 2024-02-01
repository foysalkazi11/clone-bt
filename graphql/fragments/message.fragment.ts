import { gql } from "@type";

export const MESSAGE_FRAGMENT = gql(`
  fragment Message on Message {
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
    spaceInfo {
      name
    }
    parentId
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
