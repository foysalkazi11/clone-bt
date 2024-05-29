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
  query Files($input: UserFilesInput!) {
    listUserFiles(input: $input) {
      files {
        _id
        createdAt
        spaceInfo {
          _id
          name
        }
        roomInfo {
          _id
          name
        }
        file {
          name
          url
          type
        }
      }
      nextToken
    }
  }
`);
