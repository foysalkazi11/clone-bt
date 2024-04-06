import { gql } from "@type/gql";

export const GET_ALL_GROUPS_FOR_A_TENANT = gql(`
  query GetAllGroupsForATenant {
  getAllGroupsForATenant {
    _id
    description
    groupName 
    itemCount
    items
    liveFilters
    slug
    dynamicFilter {
      dynamicFilterClient
      dynamicFilterServer
    }
  }
}
`);

export const CREATE_NEW_GROUP = gql(`
  mutation CreateNewGroup($input: GroupInput!) {
  createNewGroup(input: $input) {
    _id
    description
    groupName
    itemCount
    items
    liveFilters
    slug
    dynamicFilter {
      dynamicFilterClient
      dynamicFilterServer
    }
  }
}
`);
export const ADD_OR_REMOVE_ITEMS_ON_GROUPS = gql(`
  mutation AddOrRemoveItemsOnGroups($input: AddOrRemoveItemsOnAGroupInput!) {
  addOrRemoveItemsOnGroups(input: $input) {
    _id
    groupName
    itemCount
    items
    slug
  }
}
`);
