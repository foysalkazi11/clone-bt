import { gql } from "@type/gql";

export const GET_ALL_FAVOURITES = gql(`
  query GetAllFavoriteEntities($input: GetSpaceInput!) {
    getAllFavoriteEntities(input: $input) {
      entities {
        _id
        name
        slug
        entityType
        spaceType
        image {
          hash
          url
        }
        memberCount
        room {
          slug
          name
          _id
        }
        space {
          _id
          slug
          name
          description
        }
      }
      total
    }
  }
`);

export const TOGGLE_FAVOURITE = gql(`
  mutation ToggleFavourite($input: AddToFavoriteListInput!) {
    addOrRemoveAnEntityToFavoriteList(input: $input) {
      entities {
        _id
      }
    }
  }
`);

export const GET_FAVOURITE_STATUS = gql(`
  query GetFavouriteStatus($input: SpaceHubSettingInput!) {
    checkIfItemAddedToFavoriteList(input: $input)
  }
`);
