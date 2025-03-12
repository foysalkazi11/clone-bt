import { useQuery } from "@apollo/client";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import { PaginationState } from "@tanstack/react-table";
import { FileBundleSortEnum, OnlineStatusEnum } from "@type/graphql";
import { useMeetupContext } from "context/Meetup.context";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import { useParams, useSearchParams } from "next/navigation";
import React from "react";

const useGetAllSpaceMembers = (
  searchTerm: string = "",
  sortBy: FileBundleSortEnum = FileBundleSortEnum.Ascending,
) => {
  const queryParams = useSearchParams();
  const { profile, chat } = useParams<Params>();

  const [page, setPage] = React.useState(1);
  const { scheduleMeetId } = useMeetupContext();
  // const [{ pageIndex, pageSize }, setPagination] = React.useState<PaginationState>({
  //   pageIndex: 1,
  //   pageSize: 8,
  // });
  const { id } = useSpace();
  const { slug: roomId } = useRoom();

  const spaceId = profile ? "home" : id;
  const chatId = chat || queryParams.get("chatId");

  const { data, loading, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: searchTerm ? 1 : page,
      spaceId,
      roomId,
      searchTerm,
      sortBy,
      chatId: chatId,
      meetId: scheduleMeetId,
      status:
        (queryParams.get("status")?.toUpperCase() as OnlineStatusEnum) ||
        OnlineStatusEnum.All,
    },
  });
  const onFetchMore = (pageNo: number | undefined | null = 0) => {
    if (loading || !data) return;
    const fetched = data?.getAllMembersOfASpace?.users.length;
    const total = data?.getAllMembersOfASpace?.total;
    const hasMoreData = fetched !== total && fetched <= total;
    if (hasMoreData) {
      fetchMore({ variables: { page: pageNo || page + 1 } }).then(() => {
        setPage((prev) => pageNo || prev + 1);
      });
    }
  };

  return {
    data,
    loading,
    onFetchMore,
    pagination: { pageIndex: page, pageSize: 10 },
  };
};

export default useGetAllSpaceMembers;
