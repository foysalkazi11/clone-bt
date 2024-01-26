import { gql } from "@type";

export const GET_FILES = gql(`
  query Files($input: UserImagesInput!) {
    listUserImages(input: $input) {
      images {
        hash
        url
      }
      nextToken
    }
  }
`);
