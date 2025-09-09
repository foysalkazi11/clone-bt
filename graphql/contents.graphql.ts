import { gql } from "@type";

gql(`
  fragment Content on MediaDataType {
    _id
    name
    url
    image
    downloadUrl
    loading
    type
    mediaType
    previewUrl
    size
    thumbnail
    linkMetaData {
      canEmbed
      platform {
        name
        favicon
      }
    }
  }
`);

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
    $chatId: String
    $meetId: String
  ) {
    listUserFileBundle(
      input: {
        limit: $limit
        space: $space
        room: $room
        chatId: $chatId
        meetId: $meetId
        filter: {
          mediaType: $mediaType
          searchTerm: $searchTerm
          fileType: $fileType
          userId: $userId
        }
        sortBy: $sortBy
        nextToken: $nextToken
      }
    ) {
      mediaData {
        ...Content
        type
        location
        size
        customThumbnail
        linkType
          blogId
        spaceInfo {
          name
          slug
          spaceType
          _id
        }
        roomInfo {
          name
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
        previewUrl
        createdAt
        modifiedAt
      }
      nextToken
    }
  }
`);

export const SUBSCRIBE_CONTENT_UPLOAD = gql(`
  subscription OnThumbnailUploadConfirmed($id: ID!) {
    onThumbnailUploadConfirmed(_id: $id) {
      _id
      name
      url
      image
      thumbnail
      downloadUrl
      loading
      type
      mediaType
    }
  }
`);

export const GET_CONTENT_BY_ID = gql(`
  query GetContent($mediaId: String!) {
    getAMediaData(mediaId: $mediaId) {
      ...Content
    }
  }
`);
