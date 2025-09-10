import { useLazyQuery } from "@apollo/client";
import { useCallback, useEffect, useMemo } from "react";
import { useParams } from "next/navigation";
import { useRoom } from "context/Room.context";
import { GET_USERS_FOR_SPACE_INVITE_LIST } from "@graphql/tenant.graphql";
import { extractContactInfo } from "utils/string/extractContactInfo";
import useDebounce from "hooks/useDebounce";

export interface InviteListParams {
  spaceId?: string;
  roomId?: string;
  meetupId?: string;
  searchTerm?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}

export interface InviteListOptions {
  debounceMs?: number;
  autoSearch?: boolean;
  minSearchLength?: number;
}

export interface InviteListResult {
  users: any[];
  loading: boolean;
  error: any;
  searchUsers: (params: InviteListParams) => void;
  clearResults: () => void;
}

export const useInviteList = (
  searchValue: string,
  options: InviteListOptions = {},
): InviteListResult => {
  const { debounceMs = 300, autoSearch = true, minSearchLength = 0 } = options;

  const { tenant, space, room, meetup } = useParams<Params>();
  const roomId = room === "room" ? "" : room;
  const meetupId = meetup || "";
  const debouncedValue = useDebounce(searchValue, debounceMs);

  const [getUsersList, { data, loading, error }] = useLazyQuery(
    GET_USERS_FOR_SPACE_INVITE_LIST,
    {
      //   fetchPolicy: "cache-and-network",
    },
  );

  const searchUsers = useCallback(
    (searchParams: InviteListParams) => {
      const { firstName, lastName, email } = extractContactInfo(
        searchParams.searchTerm || "",
      );

      getUsersList({
        variables: {
          input: {
            spaceId: searchParams.spaceId || (space as string),
            searchTerm: searchParams.searchTerm || "",
            roomId: searchParams.roomId || roomId,
            meetupId: searchParams.meetupId || meetupId,
            firstName: searchParams.firstName || firstName,
            lastName: searchParams.lastName || lastName,
            email: searchParams.email || email,
          },
        },
      });
    },
    [getUsersList, space, roomId, meetupId],
  );

  const clearResults = useCallback(() => {
    // Clear the cache for this query
    getUsersList({
      variables: {
        input: {
          spaceId: "",
          searchTerm: "",
          roomId: "",
          meetupId: "",
          firstName: "",
          lastName: "",
          email: "",
        },
      },
      fetchPolicy: "cache-only",
    });
  }, [getUsersList]);

  // Auto-search when debounced value changes
  useEffect(() => {
    if (
      autoSearch &&
      debouncedValue &&
      debouncedValue.length >= minSearchLength
    ) {
      searchUsers({
        searchTerm: debouncedValue,
      });
    }
  }, [debouncedValue, autoSearch, minSearchLength, searchUsers]);

  const users = useMemo(() => {
    return data?.getUsersForSpaceInviteList || [];
  }, [data?.getUsersForSpaceInviteList]);

  return {
    users,
    loading,
    error,
    searchUsers,
    clearResults,
  };
};

export default useInviteList;
