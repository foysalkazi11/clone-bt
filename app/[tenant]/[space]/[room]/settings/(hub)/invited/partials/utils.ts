import { ApolloCache } from "@apollo/client";
import { GET_SPACE_INVITE_INFO, GET_TENANT_INVITE_INFO } from "@graphql/invited.graphql";
import { FilterInviteInput, GetSpaceInviteInput, GetTenantInviteInfoInput } from "@type/graphql";

export const updateSpaceInviteList = (
  cache: ApolloCache<any>,
  inviteId: string,
  spaceId: string,
  page: number = 1,
  limit: number = 12,
  filterInvite: FilterInviteInput = {},
) => {
  let variables: { input: GetSpaceInviteInput } = { input: { spaceId, page, limit, filterInvite } };

  cache.updateQuery(
    {
      query: GET_SPACE_INVITE_INFO,
      variables,
    },
    (previousCache) => {
      if (!previousCache?.getSpaceInviteInfo) return;
      return {
        getSpaceInviteInfo: {
          ...previousCache!.getSpaceInviteInfo,
          spaceInvites: previousCache!.getSpaceInviteInfo.spaceInvites.filter((invite) => invite._id !== inviteId),
          total: previousCache!.getSpaceInviteInfo.total - 1,
        },
      };
    },
  );
};

export const updateTenantInviteList = (cache: ApolloCache<any>, inviteId: string) => {
  let variables: { input: GetTenantInviteInfoInput } = { input: { page: 1, limit: 12, filterInvite: {} } };
  cache.updateQuery(
    {
      query: GET_TENANT_INVITE_INFO,
      variables,
    },
    (previousCache) => {
      if (!previousCache?.getTenantInviteInfo) return;
      return {
        getTenantInviteInfo: {
          ...previousCache!.getTenantInviteInfo,
          tenantInvites: previousCache!.getTenantInviteInfo.tenantInvites.filter((invite) => invite._id !== inviteId),
          total: previousCache!.getTenantInviteInfo.total - 1,
        },
      };
    },
  );
};
