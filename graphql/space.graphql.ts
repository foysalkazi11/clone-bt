import { gql } from "@type";

gql(`
  fragment Space on Space {
    _id
    name
    members {
      email
    }
    facilitators {
      email
    }
    spaceImage {
      hash
      url
    }
    isEnabledJoin
    isPublishedToDiscovery
  }
`);

export const GET_SPACE_BY_ID = gql(`
  query Space($spaceId: ID!) {
    getSpaceById(spaceId: $spaceId) {
      ...Space
    }
  }
`);

export const EDIT_SPACE = gql(`
  mutation EditSpace($data: EditSpace!) {
    editASpace(input: $data) {
      ...Space
    }
  }
`);

export const GET_ALL_SPACES = gql(`
  query GetAllSpaces {
    getAllSpaces {
      ...Space
    }
  }
`);

export const GET_MY_SPACES = gql(`
  query GetMySpaces {
    getMySpaces {
      ...Space
    }
  }
`);

export const JOIN_SPACE = gql(`
  mutation JoinSpace($spaceId: ID!) {
    joinASpace(input: { spaceId: $spaceId })
  }
`);

export const SPACE_EMBED_INFO = gql(`
  query GetSpaceEmbed($spaceId: ID!) {
    getSpaceById(spaceId: $spaceId) {
      _id
      name
    }
  }
`);
