import { gql } from "@type";

export const GET_CONTENTS = gql(`
  query Contents(
    $limit: Int!
    $space: String!
    $room: String
    $nextToken: String
    $sortBy: FileBundleSortEnum
    $mediaType: MediaTypeEnum
    $searchTerm: String
  ) {
    listUserFileBundle(
      input: {
        limit: $limit
        space: $space
        room: $room
        filter: { mediaType: $mediaType, searchTerm: $searchTerm }
        sortBy: $sortBy
        nextToken: $nextToken
      }
    ) {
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
