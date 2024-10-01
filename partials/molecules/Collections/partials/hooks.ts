import { ApolloCache, useMutation } from "@apollo/client";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import {
  GET_ALL_GROUPS_FOR_A_TENANT,
  GET_ALL_GROUPS_FOR_A_SPACE,
  UPDATE_A_GROUP,
} from "@graphql/collection.graphql";
import {
  GetAllGroupsForATenantQuery,
  GetAllGroupsForASpaceQuery,
} from "@type/graphql";

export const useReadTenantCollection = () => {
  const readTenantCollection = (cache: ApolloCache<any>) => {
    const { getAllGroupsForATenant } = cache.readQuery({
      query: GET_ALL_GROUPS_FOR_A_TENANT,
    }) as GetAllGroupsForATenantQuery;

    return getAllGroupsForATenant;
  };

  return readTenantCollection;
};

export const useWriteTenantCollection = () => {
  const writeTenantCollection = (cache: ApolloCache<any>, data: any) => {
    cache.writeQuery({ query: GET_ALL_GROUPS_FOR_A_TENANT, data });
  };
  return writeTenantCollection;
};

export const useReadSpaceCollection = () => {
  const readSpaceCollection = (cache: ApolloCache<any>, spaceId: string) => {
    const { getAllGroupsForASpace } = cache.readQuery({
      query: GET_ALL_GROUPS_FOR_A_SPACE,
      variables: { input: { spaceId } },
    }) as GetAllGroupsForASpaceQuery;

    return getAllGroupsForASpace;
  };

  return readSpaceCollection;
};

export const useWriteSpaceCollection = () => {
  const writeSpaceCollection = (
    cache: ApolloCache<any>,
    data: any,
    spaceId: string,
  ) => {
    cache.writeQuery({
      query: GET_ALL_GROUPS_FOR_A_SPACE,
      variables: { input: { spaceId } },
      data,
    });
  };
  return writeSpaceCollection;
};
