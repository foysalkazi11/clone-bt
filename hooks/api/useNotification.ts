import { useQuery, useSubscription } from "@apollo/client";
import { SUBSCRIBE_CONVERSATION } from "@graphql/message.graphql";
import { useUser } from "context/Auth.context";

const useNotification = (space: string) => {
  const { id } = useUser();
  const { data, error } = useSubscription(SUBSCRIBE_CONVERSATION, {
    variables: {
      space,
      targetUserId: id,
    },
  });
  console.log(data, error);
};

export default useNotification;
