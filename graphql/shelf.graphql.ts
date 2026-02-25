import { gql } from "@type";

gql(`
  fragment ShelfDetail on SimpleSpaceArchive {
    _id
    archiveName
    description
    files
    createdBy
    archiveType
    viewOnly
    defaultMediaAccess
    meetId {
      name
    }
    roomId {
      name
    }
    spaceId {
      name
    }
  }

  fragment Shelf on ShelfVersion {
    _id
    accessStatus
    hasAccess
    settings {
      archiveAccess
    }
    groupIds {
      _id
      groupName
      slug
    }
    archiveInfo {
      ...ShelfDetail
    }
    isSourceVersion
    mediaCount
    
  }
`);

gql(`
  fragment MediaContent on MediaDataType {
    _id
    name
    description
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
      name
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
  fragment MediaWithVersion on MediaVersion {
    _id
    access
    accessStatus
    groupIds {
      _id
      groupName
      slug
    }
    commentStatus
    mediaInfo {
      ...MediaContent
    }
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
  query GetArchives($input: GetAllSpaceBlogInput!) {
    getAllSpaceArchives(input: $input) {
      ...Shelf
    }
  }
`);
export const GET_ARCHIVES_GLOBAL = gql(`
  query GetAllSpaceArchivesGlobal($input: GetAllSpaceBlogInput!) {
  getAllSpaceArchivesGlobal(input: $input) {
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

export const GET_SHELF_HUB_CONTENT = gql(`
   query HubShelfContent(
    $limit: Float!
    $page: Float
    $nextToken: String
    $sortBy: FileBundleSortEnum
    $mediaType: MediaTypeEnum
    $searchTerm: String
    $fileType: String
    $userId: String
    $tags: [String!]
    $archiveIds: [String!]
    $roomSlug: String
    $spaceId: String
    $date: DateFilterObject
  ) {
    getAllMediaDataByArchiveIdsForHub(
      input: {
        limit: $limit
        page: $page
        filter: {
          mediaType: $mediaType
          searchTerm: $searchTerm
          fileType: $fileType
          userId: $userId
          tags: $tags
          date: $date
        }
        archiveIds: $archiveIds
        sortBy: $sortBy
        nextToken: $nextToken
        roomSlug: $roomSlug
        spaceId: $spaceId
      }
    ) {
      mediaData {
        ...MediaWithVersion
        shelfVersion {
          _id
        }
      }
      nextToken
      total
    }
  }
`);
export const GET_SHELF_HUB_CONTENT_GLOBAL = gql(`
   query HubShelfContentGlobal(
    $limit: Float!
    $page: Float
    $nextToken: String
    $sortBy: FileBundleSortEnum
    $mediaType: MediaTypeEnum
    $searchTerm: String
    $fileType: String
    $userId: String
    $tags: [String!]
    $archiveIds: [String!]
    $tenantId:String
    $roomSlug: String
    $spaceId: String
    $date: DateFilterObject
  ) {
    getAllMediaDataByArchiveIdsForHubGlobal(
      input: {
        limit: $limit
         page: $page
        filter: {
          mediaType: $mediaType
          searchTerm: $searchTerm
          fileType: $fileType
          userId: $userId
          tags: $tags
          date: $date
        }
        archiveIds: $archiveIds
        sortBy: $sortBy
        nextToken: $nextToken
        tenantId:  $tenantId
        roomSlug: $roomSlug
        spaceId: $spaceId
      }
    ) {
      mediaData {
        ...MediaWithVersion
        shelfVersion {
          _id
        }
      }
      nextToken
      total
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
        filter: {
          mediaType: $mediaType
          searchTerm: $searchTerm
          fileType: $fileType
          userId: $userId
          tags: $tags
        }
        sortBy: $sortBy
        nextToken: $nextToken
      }
    ) {
      mediaData {
        ...MediaWithVersion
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
        ...MediaWithVersion
      }
    }
  }
`);

export const EDIT_A_MEDIA_DATA = gql(`
  mutation EditAMediaData($input: EditMediaFileInput!) {
    editAMediaData(input: $input) {
      ...MediaWithVersion
    }
  }
`);
export const EDIT_MULTIPLE_MEDIA_DATA = gql(`
  mutation EditMultipleMediaData($input: [EditMediaFileInput!]!) {
  editMultipleMediaData(input: $input) {
    ...MediaWithVersion
  }
}
`);

export const DELETE_MEDIA = gql(`
  mutation DeleteMedia($input: RemoveAVersionFromShelfInput!) {
    removeAVersionFromShelf(input: $input)
  }
`);
export const DELETE_MULTIPLE_MEDIA = gql(`
 mutation RemoveMultipleVersionsFromShelf($input: RemoveMultipleVersionsFromShelfInput!) {
  removeMultipleVersionsFromShelf(input: $input)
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

export const GET_A_VERSION_MEDIA = gql(`
  query MediaVersion($mediaVersionId: String) {
    getAMediaVersionData(mediaVersionId: $mediaVersionId) {
      ...MediaWithVersion
    }
  }
`);
export const GET_A_VERSION_MEDIA_GLOBAL = gql(`
  query MediaVersionGlobal($mediaVersionId: String) {
    getAMediaVersionDataGlobal(mediaVersionId: $mediaVersionId) {
      ...MediaWithVersion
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

export const GET_SHARE_SHELF_SUGGESTIONS = gql(`
  query ShareShelfSuggestions(
    $getAllSpaceArchivesForCreatingVersionInput2: GetAllSpaceBlogInput!
  ) {
    getAllSpaceArchivesForCreatingVersion(
      input: $getAllSpaceArchivesForCreatingVersionInput2
    ) {
      _id
      archiveName
      source
      alreadyExists
      archiveType
      sourceFrom
      archiveSettingInfo{
			archiveAccess
		}
    }
  }
`);

export const CREATE_SHELF_VERSION = gql(`
  mutation CreateNewShelfVersion($input: CreateNewShelfVersionInput!) {
    createNewShelfVersion(input: $input) {
      ...Shelf
    }
  }
`);

export const MEDIA_TAGS_BY_SHELF = gql(`
  query MediaTagByArchive($spaceArchiveId: ID!) {
    getAllMediaTagsForAArchive(spaceArchiveId: $spaceArchiveId)
  }
`);

export const MEDIA_TAGS = gql(`
  query MediaTags($input: GetAllSpaceBlogInput!) {
    getAllMediaTags(input: $input)
  }
`);
export const MEDIA_TAGS_GLOBAL = gql(`
  query MediaTagsGlobal($input: GetAllSpaceBlogInput!) {
    getAllMediaTagsGlobal(input: $input)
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

export const GET_ADD_SHELF_SUGGESTION = gql(`
  query CheckExistenceOfAMediaInShelves(
    $checkExistenceOfAMediaInShelvesInput2: CheckExistenceOfAMediaInShelfInput!
  ) {
    checkExistenceOfAMediaInShelves(
      input: $checkExistenceOfAMediaInShelvesInput2
    ) {
      isExists
      name
      _id: shelfId
    }
  }
`);

export const GET_SHELF_THUMBNAILS = gql(`
  query ShelfThumbnails($input: PointerMediaInput!) {
    getAllMediaWithPointer(input: $input) {
      medias {
        _id
        mediaInfo {
          name
          image
          customThumbnail
        thumbnail
        _id
        }
        shelfVersion {
          _id
        }
      }
      nextToken
      prevToken
    }
  }
`);
