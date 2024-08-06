import { gql } from "@type";
import { MediaType } from "@type/graphql";

export const GET_CONTENTS = gql(`
  query Contents(
    $limit: Int!
    $space: String!
    $room: String
    $nextToken: String
    $sortBy: FileBundleSortEnum
    $mediaType: MediaTypeEnum
    $searchTerm: String
    $fileType: String
    $userId: String
  ) {
    listUserFileBundle(
      input: {
        limit: $limit
        space: $space
        room: $room
        filter: { mediaType: $mediaType, searchTerm: $searchTerm,fileType: $fileType, userId: $userId}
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
          downloadUrl
          location
          size
          customThumbnail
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
          displayName
          firstName
          lastName
          _id
        }
        createdAt
        modifiedAt
      }
      nextToken
    }
  }
`);
