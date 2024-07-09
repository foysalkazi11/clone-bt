import { gql } from "@type";

export const GET_CONTENTS = gql(`
  query Contents($input: UserFileBundleInput!) {
    listUserFileBundle(input: $input) {
      mediaData {
        _id
        media {
          name
          url
          type
          image
          mediaType
          hash
          title
          thumbnail
        }
        spaceInfo {
          name
          slug
          spaceType
          _id
        }
        roomInfo {
          slug
          _id
        }
        senderInfo {
          image
        }
        createdAt
      }
      nextToken
    }
  }
`);
