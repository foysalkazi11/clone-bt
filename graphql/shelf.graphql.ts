import { gql } from "@type";

gql(`
  fragment Shelf on SimpleSpaceArchive {
    _id
    archiveName
    description
    files
  }
`);

export const CREATE_ARCHIVE = gql(`
  mutation CreateArchive($data: CreateNewSpaceArchive!) {
    createNewSpaceArchive(input: $data) {
      ...Shelf
    }
  }
`);

export const EDIT_SHELF = gql(`
  mutation EditShelf($input: EditSpaceArchive!) {
    editSpaceArchive(input: $input) {
      ...Shelf
    }
  }
`);

export const DELETE_SHELF = gql(`
  mutation DeleteShelf($input: DeleteSpaceArchiveInput!) {
    deleteSpaceArchive(input: $input)
  }
`);

export const GET_ARCHIVES = gql(`
  query GetArchives($spaceId: String!, $roomId: String) {
    getAllSpaceArchives(input: {roomSlug: $roomId, spaceId: $spaceId}) {
      ...Shelf
    }
  }
`);

export const GET_ARCHIVE = gql(`
  query GetArchive($archiveId: ID!) {
    getASpaceArchiveById(spaceArchiveId: $archiveId) {
      ...Shelf
    }
  }
`);

export const GET_SHELF_CONTENT = gql(`
  query ShelfContent(
    $limit: Float!
    $archiveId: String!
    $nextToken: String
    $sortBy: FileBundleSortEnum
    $mediaType: MediaTypeEnum
    $searchTerm: String
    $fileType: String
    $userId: String
  ) {
    getAllMediaDataByArchiveId(
      input: {
        archiveId: $archiveId
        limit: $limit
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
          title: name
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

export const UPDATE_SHELF = gql(`
  mutation AddOrRemoveContentsToASpaceArchive(
    $input: AddOrRemoveBlogsToASpaceArchiveInput!
  ) {
    addOrRemoveContentsToASpaceArchive(input: $input)
  }
`);

export const CREATE_NEW_MEDIA_DATA = gql(`
 mutation CreateNewMediaData($input: NewMediaDataInput!) {
  createNewMediaData(input: $input) {
     mediaData {
        _id
        media {
          name
          url
          type
          image
          mediaType
          hash
          title: name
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
  }
}
`);
export const LINK_PREVIEW = gql(`
 query LinkPreview($link: String) {
  linkPreview(link: $link) {
    _id
		link
		title: name
		description
		image
		platform{
			name
			favicon
		}
  }
}
`);

export const GET_A_MEDIA_DATA = gql(`
query GetAMediaData($mediaId: String!) {
  getAMediaData(mediaId: $mediaId) {
    _id
    createdAt
    modifiedAt
     averageRatings
    myRating
    ratingsCount
    totalRatings
     senderInfo {
      _id
      displayName
        firstName
        lastName
        image
    }
    media {
      access
      description
        name
        url
        type
        image
        mediaType
        hash
        title: name
        thumbnail
      location
      size
      customThumbnail
      tags
      groupIds {
        _id
        groupName
        slug
      }
      pricing {
        cost
        currency
        discount
      }
    }
  }
}
`);
export const EDIT_A_MEDIA_DATA = gql(`
mutation EditAMediaData($input: EditMediaFileInput!) {
  editAMediaData(input: $input) {
     _id
    createdAt
    modifiedAt
     averageRatings
    myRating
    ratingsCount
    totalRatings
    senderInfo {
      _id
      displayName
        firstName
        lastName
        image
    }
    media {
      access
      description
        name
        url
        type
        image
        mediaType
        hash
        title: name
        thumbnail
      location
      size
      customThumbnail
      tags
      groupIds {
        _id
        groupName
        slug
      }
      pricing {
        cost
        currency
        discount
      }
    }
  }
}
`);

export const ADD_MEDIA_RATING = gql(`
 mutation AddMediaRating($input: AddMediaRatingInput!) {
  addMediaRating(input: $input) {
    totalRatings
    ratingsCount
    myRating
    averageRatings
  }
}
`);
