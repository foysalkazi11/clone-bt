import { useSubscription } from "@apollo/client";
import { SUBSCRIBE_MENTION } from "@graphql/mentions.graphql";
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
  const { data: mention } = useSubscription(SUBSCRIBE_MENTION, {
    variables: {
      space,
      targetUserId: id,
    },
  });

  console.log(data, mention);
};

export default useNotification;
