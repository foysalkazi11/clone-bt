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
export const GET_ALL_GROUPS_FOR_A_SPACE = gql(`
  query GetAllGroupsForASpace($input: GetAllGroupsForASpaceInput!) {
  getAllGroupsForASpace(input: $input) {
    _id
    description
    groupName
    items
    itemCount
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
export const UPDATE_A_GROUP = gql(`
 mutation UpdateAGroup($input: EditGroup!) {
  updateAGroup(input: $input) {
    _id
    description
    groupName
    items
    itemCount
    liveFilters
    slug
    dynamicFilter {
      dynamicFilterClient
      dynamicFilterServer
    }
  }
}
`);

export const DELETE_A_GROUP = gql(`
 mutation DeleteAGroup($input: GroupItemsInput!) {
  deleteAGroup(input: $input)
}
`);

export const VIEW_ITEMS_IN_A_USER_GROUP = gql(`
 query ViewItemsInAUserGroup($input: ViewGroupItemsInput!) {
  viewItemsInAUserGroup(input: $input) {
    users {
      _id
      createdAt
      displayName
      email
      firstName
      image
      lastName
      location
      phoneNumber
      role
    }
    total
    dynamicFilterServer
    dynamicFilterClient
  }
}
`);

export const VIEW_USERS_WITHIN_GROUP = gql(`
  query GroupMembers($input: ViewGroupItemsInput!) {
    viewItemsInAUserGroup(input: $input) {
      users {
        _id
        createdAt
        displayName
        email
        firstName
        image
        lastName
        location
        phoneNumber
        role
      }
      total
    }
  }
`);
