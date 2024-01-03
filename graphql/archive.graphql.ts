import { gql } from "@type";

export const CREATE_ARCHIVE = gql(`
  mutation CreateArchive($data: CreateNewSpaceArchive!) {
    createNewSpaceArchive(input: $data) {
      _id
    }
  }
`);

export const GET_ARCHIVES = gql(`
  query GetArchives($spaceId: String!) {
    getAllSpaceArchives(spaceId: $spaceId) {
      _id
      archiveName
    }
  }
`);

export const GET_ARCHIVE = gql(`
  query GetArchive($archiveId: ID!) {
    getASpaceArchiveById(spaceArchiveId: $archiveId) {
      archiveName
      spaceBlogs {
        ...SpaceBlog
      }
    }
  }
`);
