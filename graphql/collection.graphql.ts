import { gql } from "@type/gql";

export const GET_ALL_GROUPS_FOR_A_TENANT = gql(`
  query GetAllGroupsForATenant($groupType: GroupType!) {
  getAllGroupsForATenant(groupType: $groupType) {
    _id
    description
    groupName
    groupType
    items
    liveFilters
    slug
  }
}
`);
