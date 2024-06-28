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
      spaceBlogs {
        ...Blog
      }
    }
  }
`);

// export const GET_ARCHIVE_CONTENTS = gql`

// `

export const UPDATE_SHELF = gql(`
  mutation AddOrRemoveContentsToASpaceArchive(
    $input: AddOrRemoveBlogsToASpaceArchiveInput!
  ) {
    addOrRemoveContentsToASpaceArchive(input: $input)
  }
`);
