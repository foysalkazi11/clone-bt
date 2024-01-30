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
        room
        space
      }
      nextToken
    }
  }
`);
