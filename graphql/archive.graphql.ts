import { gql } from "@type";

export const CREATE_ARCHIVE = gql(`
  mutation CreateArchive($data: CreateNewSpaceArchive!) {
    createNewSpaceArchive(input: $data) {
      _id
      archiveName
      files
    }
  }
`);

export const GET_ARCHIVES = gql(`
  query GetArchives($spaceId: String!, $roomId: String) {
    getAllSpaceArchives(input: {roomSlug: $roomId, spaceId: $spaceId}) {
      _id
      archiveName
      files
    }
  }
`);

export const GET_ARCHIVE = gql(`
  query GetArchive($archiveId: ID!) {
    getASpaceArchiveById(spaceArchiveId: $archiveId) {
      archiveName
      spaceBlogs
    }
  }
`);

export const GET_ARCHIVE_CONTENTS = gql(`
  query GetAllMediaDataByArchiveId($input: GetAllMediaDataByArchiveId!) {
    getAllMediaDataByArchiveId(input: $input) {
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

export const UPDATE_SHELF = gql(`
  mutation AddOrRemoveContentsToASpaceArchive(
    $input: AddOrRemoveBlogsToASpaceArchiveInput!
  ) {
    addOrRemoveContentsToASpaceArchive(input: $input)
  }
`);

export const CREATE_NEW_MEDIA_DATA = gql(`
  mutation CreateNewMediaData($input: NewMediaDataInput!) {
  createNewMediaData(input: $input)
}
`);
export const LINK_PREVIEW = gql(`
 query LinkPreview($link: String) {
  linkPreview(link: $link) {
    _id
		link
		title
		description
		image
		platform{
			name
			favicon
		}
  }
}
`);
