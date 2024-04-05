import { gql } from "@type/gql";

export const GET_ALL_GROUPS_FOR_A_TENANT = gql(`
  query GetAllGroupsForATenant {
  getAllGroupsForATenant {
    _id
    description
    groupName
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
