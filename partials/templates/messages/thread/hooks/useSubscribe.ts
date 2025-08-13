import { useApolloClient } from "@apollo/client";
import { addDirectMessageToThread } from "@graphql/cache/_message";
import { SUBSCRIBE_TO_DIRECT_MESSAGE } from "@graphql/direct-message.graphql";
import { OnDirectMessageSubscription } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useParams, useSearchParams } from "next/navigation";
import { useCallback } from "react";

// direct message subscription
const useSubscribeForDirectMessage = (subscribeToMore: any) => {
  const params = useParams();
  const searchParams = useSearchParams();
  const chatId = params?.chat || searchParams.get("chatId");
  const { id: receiverId } = useUser();
  const { id: tenantId } = useTenant();
  const { cache } = useApolloClient();

  const onSubscribe = useCallback(() => {
    subscribeToMore({
      document: SUBSCRIBE_TO_DIRECT_MESSAGE,
      variables: { tenantId, chatId },
      //@ts-ignore -> For not returning anything in updateQuery
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = (subscriptionData.data as OnDirectMessageSubscription)
          ?.onUserMessageCreatedByParticipant;
        // console.log("onSubscribe direct", message);

        const isMyMessage = message.senderId === receiverId;
        if (isMyMessage) return prev;
        addDirectMessageToThread(cache, message);
      },
    });
  }, [cache, chatId, receiverId, subscribeToMore, tenantId]);
  return onSubscribe;
};

export default useSubscribeForDirectMessage;
