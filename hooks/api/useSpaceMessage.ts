import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import {
  Exact,
  MessageOrderType,
  SpaceMessageQuery,
  SpaceMessageQueryVariables,
} from "@type/graphql";

export type TSpaceMessageQuery = SpaceMessageQueryVariables;
type TOnCompleted = (data: SpaceMessageQuery) => void;

const useSpaceMessage = (
  variables: TSpaceMessageQuery,
  notifyOnNetworkStatusChange: boolean = false,
  onCompleted: TOnCompleted = () => {},
) => {
  const { data, loading, fetchMore, subscribeToMore } = useQuery(
    GET_SPACE_MESSAGES,
    { variables, notifyOnNetworkStatusChange, onCompleted },
  );

  return { data, loading, fetchMore, subscribeToMore };
};

export default useSpaceMessage;
