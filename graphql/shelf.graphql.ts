import { gql } from "@type";

gql(`
  fragment Shelf on SimpleSpaceArchive {
    _id
    archiveName
    description
    files
    isPrivate
    hasAccess
    groupIds {
      _id
      groupName
      slug
    }
    # archiveSettingInfo {
    #   settings {
    #     archiveAccess
    #   }
    # }
  }
`);

gql(`
  fragment MediaContent on MediaDataType {
    _id
    name
    url
    type
    image
    mediaType
    hash
    thumbnail
    downloadUrl
    location
    size
    customThumbnail
    linkType
    blogId
    averageRatings
    myRating
    ratingsCount
    totalRatings
    tags
    audioMetaData {
      duration
    }
    videoMetaData {
      duration
    }
    linkMetaData {
      canEmbed
      platform {
        name
        favicon
      }
    }
    platform {
      favicon
      name
    }
    pricing {
      cost
      currency
      discount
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
    $tags: [String!]
  ) {
    getAllMediaDataByArchiveId(
      input: {
        archiveId: $archiveId
        limit: $limit
        filter: { mediaType: $mediaType, searchTerm: $searchTerm,fileType: $fileType, userId: $userId,tags:$tags}
        sortBy: $sortBy
        nextToken: $nextToken
        
      }
    ) {
      mediaData {
        ...MediaContent
      }
      nextToken
      total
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
        ...MediaContent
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
    url
    canEmbed
    linkType
  }
}
`);

export const GET_A_MEDIA_DATA = gql(`
  query GetAMediaData($mediaId: String!) {
    getAMediaData(mediaId: $mediaId) {
      ...MediaContent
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

      access
      description
      name
      url
      type
      image
      mediaType
      linkType
      blogId
      hash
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
`);
export const EDIT_A_MEDIA_DATA = gql(`
mutation EditAMediaData($input: EditMediaFileInput!) {
  editAMediaData(input: $input) {
  ...MediaContent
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
    
      access
      description
        name
        url
        type
        image
        mediaType
        hash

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

// export const GET_MEDIA_MUTE_STATUS = gql(`
//  query GetMediaMuteStatus($mediaId: String!) {
//   getMediaMuteStatus(mediaId: $mediaId)
// }
// `);
// export const TOGGLE_MUTE_STATUS_FOR_MEDIA = gql(`
//  mutation ToggleMuteStatusForAMedia($toggleMuteStatusForAMediaMediaId2: String!) {
//   toggleMuteStatusForAMedia(mediaId: $toggleMuteStatusForAMediaMediaId2)
// }
// `);
// export const LEAVE_A_SPACE = gql(`
// mutation LeaveASpace($input: LeaveASpaceInput!) {
//   leaveASpace(input: $input)
// }
// `);

export const GET_ALL_MEDIA_TAGS_FOR_A_ARCHIVE = gql(`
query GetAllMediaTagsForAArchive($spaceArchiveId: ID!) {
  getAllMediaTagsForAArchive(spaceArchiveId: $spaceArchiveId)
}
`);

export const GET_ALL_ADDED_MEMBER_OF_SHELF_CONTENT = gql(`
  query GetAllMembersOfAContent($input: GetAllMembersOfAContent!) {
    getAllMembersOfAContent(input: $input) {
      _id
      displayName
      firstName
      lastName
      email
    }
  }
`);
