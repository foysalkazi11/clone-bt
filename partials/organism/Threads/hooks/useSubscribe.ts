import { useApolloClient } from "@apollo/client";
import { addMessageToThread } from "@graphql/cache/_thread";
import { SUBCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { useCallback } from "react";
import pushNotification from "utils/ui/pushNotification";

const useSubscribe = (space: string, subscribeToMore: any) => {
  const { id } = useUser();
  const { cache } = useApolloClient();
  const onSubscribe = useCallback(() => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space },
      //@ts-ignore -> For not returning anything in updateQuery
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        const isMyMessage = message.senderProfile?._id === id;
        if (isMyMessage) return prev;

        addMessageToThread(cache, message);
        pushNotification(
          `You have a new Message from ${message.senderProfile?.name} in ${message.space?.name}`,
        );
      },
    });
  }, [cache, id, space, subscribeToMore]);
  return onSubscribe;
};

export default useSubscribe;
