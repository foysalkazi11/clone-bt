import { gql } from "@type";

export const GET_FILES = gql(`
  query Files($input: UserImagesInput!) {
    listUserImages(input: $input) {
      images {
        _id
        chatId
        image {
          hash
          url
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
