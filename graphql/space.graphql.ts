import { gql } from "@type";

gql(`
  fragment Space on Space {
    _id
    name
    slug
    members {
      email
      roleType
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
  query Space($spaceId: String!) {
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
    getAllSpacesGlobal {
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
  mutation JoinSpace($spaceId: String!) {
    joinASpace(spaceId: $spaceId)
  }
`);

export const SPACE_EMBED_INFO = gql(`
  query GetSpaceEmbed($spaceId: String!) {
    getSpaceById(spaceId: $spaceId) {
      _id
      name
    }
  }
`);
