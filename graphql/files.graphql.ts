import { gql } from "@type";

export const GET_IMAGES = gql(`
  query Images($input: UserImagesInput!) {
    listUserImages(input: $input) {
      images {
        _id
        chatId
        image {
          hash
          url
          fileName
        }
        spaceInfo{

          slug
          name
        }
        roomInfo {
          slug
        }
        senderInfo{
          image
        }
        createdAt
      }
      nextToken
    }
  }
`);

export const GET_FILES = gql(`
  query Files($input: UserFileBundleInput!) {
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
