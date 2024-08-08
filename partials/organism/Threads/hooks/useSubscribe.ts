import { useApolloClient } from "@apollo/client";
import { addMessageToThread } from "@graphql/cache/_thread";
import { SUBSCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";
import { OnSpaceMessageSubscription } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { useCallback } from "react";
import pushNotification from "utils/ui/pushNotification";

const useSubscribe = (space: string, subscribeToMore: any) => {
  const { id } = useUser();
  const { name } = useTenant();
  const { cache } = useApolloClient();
  const onSubscribe = useCallback(() => {
    subscribeToMore({
      document: SUBSCRIBE_SPACE_MESSAGE,
      variables: { space },
      //@ts-ignore -> For not returning anything in updateQuery
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = (subscriptionData.data as OnSpaceMessageSubscription)
          ?.onCreateMessageBySpaceId;

        const isMyMessage = message.senderProfile?._id === id;
        if (isMyMessage) return prev;

        addMessageToThread(cache, message);
        pushNotification(`${name} : ${message.spaceInfo?.name}`, {
          body: `You have a new message`,
          image: message.senderProfile?.image ?? "/default-user.jpg",
          icon: message.senderProfile?.image ?? "/default-user.jpg",
          tag: "message",
        });
      },
    });
  }, [cache, id, name, space, subscribeToMore]);
  return onSubscribe;
};

export default useSubscribe;
