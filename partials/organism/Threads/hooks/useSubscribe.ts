import { useApolloClient } from "@apollo/client";
import {
  addCommentToMedia,
  addMessageToThread,
  //handleToUpdateCacheMessage,
} from "@graphql/cache/_thread";
import { SUBSCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";
import { OnSpaceMessageSubscription } from "@type/graphql";
import { useUser } from "context/Auth.context";

import { useCallback } from "react";
import useUpdateCacheMessage from "./useUpdateCacheMessage";
import { useTenant } from "context/Tenant.context";

const useSubscribe = (space: string, subscribeToMore: any) => {
  const { id } = useUser();
  const { cache } = useApolloClient();
  const { slug: tenant } = useTenant();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const onSubscribe = useCallback(() => {
    subscribeToMore({
      document: SUBSCRIBE_SPACE_MESSAGE,
      variables: { ...(space === "home" ? {} : { space }), tenantId: tenant },
      //@ts-ignore -> For not returning anything in updateQuery
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = (subscriptionData.data as OnSpaceMessageSubscription)
          ?.onCreateMessageBySpaceId;
        const isMyMessage = message.senderId === id;
        if (isMyMessage) return prev;
        //addMessageToThread(cache, data?.createMessage);
        handleToUpdateCacheMessage(cache, message);
      },
    });
  }, [cache, id, space, subscribeToMore]);
  return onSubscribe;
};

export default useSubscribe;
