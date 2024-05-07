import { gql } from "@type";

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
    images {
      fileName
      hash
      url
    }
    files {
      name
      type
      url
    }
    parentId
    isPinned
    totalReplies
    link {
      title
      image
      description
      link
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
    siblingMessage{
			senderProfile{
				displayName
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
