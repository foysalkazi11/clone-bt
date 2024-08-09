import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { Exact, MessageOrderType, SpaceMessageQuery } from "@type/graphql";

type TVariables = {
  space: string;
  user?: string | undefined;
  nextToken?: string | undefined;
  prevToken?: string | undefined;
  order?: MessageOrderType;
  messageId?: string | undefined;
  room?: string | undefined;
  receiver?: string | undefined;
};
type TOnCompleted = (data: SpaceMessageQuery) => void;

const useSpaceMessage = (
  variables: TVariables,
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
