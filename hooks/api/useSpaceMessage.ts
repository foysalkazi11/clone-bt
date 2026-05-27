import { useQuery, WatchQueryFetchPolicy } from "@apollo/client";
import {
  GET_SPACE_MESSAGES,
  GET_SPACE_MESSAGES_GLOBAL,
} from "@graphql/thread.graphql";
import {
  Exact,
  MessageOrderType,
  SpaceMessageQuery,
  SpaceMessageQueryVariables,
} from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useParams } from "next/navigation";

export type TSpaceMessageQuery = SpaceMessageQueryVariables;
type TOnCompleted = (data: SpaceMessageQuery) => void;

const useSpaceMessage = (
  variables: TSpaceMessageQuery,
  notifyOnNetworkStatusChange: boolean = false,
  onCompleted: TOnCompleted = () => {},
  fetchPolicy?: WatchQueryFetchPolicy,
) => {
  const { id } = useUser();
  const params = useParams();
  const { data, loading, fetchMore, subscribeToMore, client } = useQuery(
    GET_SPACE_MESSAGES,
    {
      variables,
      notifyOnNetworkStatusChange,
      onCompleted,
      fetchPolicy: fetchPolicy || "cache-and-network",
      skip: id ? false : true,
    },
  );
  const {
    data: dataGlobal,
    loading: loadingGlobal,
    fetchMore: fetchMoreGlobal,
    subscribeToMore: subscribeToMoreGlobal,
    client: clientGlobal,
  } = useQuery(GET_SPACE_MESSAGES_GLOBAL, {
    variables: { ...variables, tenantId: (params?.tenant as string) || "" },
    notifyOnNetworkStatusChange,
    fetchPolicy: fetchPolicy || "cache-and-network",
    skip: id ? true : false,
  });

  return id
    ? {
        data: data?.listMessagesForSpace,
        loading,
        fetchMore,
        subscribeToMore,
        client,
      }
    : {
        data: dataGlobal?.listMessagesForSpaceGlobal,
        loading: loadingGlobal,
        fetchMore: fetchMoreGlobal,
        subscribeToMore: subscribeToMoreGlobal,
        client: clientGlobal,
      };
};

export default useSpaceMessage;
