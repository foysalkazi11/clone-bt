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
        }
        spaceInfo {
          name
          slug
          spaceType
        }
        roomInfo {
          slug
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
