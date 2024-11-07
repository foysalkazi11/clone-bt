import { useApolloClient } from "@apollo/client";
import { addDirectMessageToThread } from "@graphql/cache/_message";
import { SUBSCRIBE_TO_DIRECT_MESSAGE } from "@graphql/direct-message.graphql";
import { OnDirectMessageSubscription } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useParams, useSearchParams } from "next/navigation";
import { useCallback } from "react";

const useSubscribe = (subscribeToMore: any) => {
  const { profile } = useParams<{ profile: string }>();
  const queryParams = useSearchParams();
  const chatId = queryParams.get("chatId");
  const { id: receiverId } = useUser();
  const { id: tenantId } = useTenant();
  const { cache } = useApolloClient();
  const onSubscribe = useCallback(() => {
    subscribeToMore({
      document: SUBSCRIBE_TO_DIRECT_MESSAGE,
      variables: { tenantId, chatId: profile || chatId },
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
  }, [cache, profile, receiverId, subscribeToMore, tenantId, chatId]);
  return onSubscribe;
};

export default useSubscribe;
