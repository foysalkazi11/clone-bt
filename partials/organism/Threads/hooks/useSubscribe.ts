import { OperationVariables, useApolloClient } from "@apollo/client";
import {
  addCommentToMedia,
  addMessageToThread,
  //handleToUpdateCacheMessage,
} from "@graphql/cache/_thread";
import {
  SUBSCRIBE_HUB_MESSAGE,
  SUBSCRIBE_SPACE_MESSAGE,
} from "@graphql/thread.graphql";
import {
  Exact,
  InputMaybe,
  MeetFilterInput,
  OnHubMessageSubscription,
  OnSpaceMessageSubscription,
  Scalars,
  SpaceMessageQuery,
} from "@type/graphql";
import { useUser } from "context/Auth.context";

import { useCallback } from "react";
import useUpdateCacheMessage from "./useUpdateCacheMessage";
import { useTenant } from "context/Tenant.context";

const useSubscribe = (space: string, subscribeToMore: any) => {
  const { id } = useUser();
  const { cache } = useApolloClient();
  const { slug: tenant } = useTenant();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();

  const isHome = space === "home";
  const onSubscribe = useCallback(() => {
    if (isHome) {
      subscribeToMore({
        document: SUBSCRIBE_HUB_MESSAGE,
        variables: { tenantId: tenant, receiverId: id },
        updateQuery: (
          prev: SpaceMessageQuery,
          {
            subscriptionData,
          }: { subscriptionData: { data: OnHubMessageSubscription } },
        ) => {
          const message = subscriptionData?.data?.onCreateHomeMessage;
          if (!message) return prev;

          const isHomeMessage = !message.chatId && message.space === "home";
          const isMyMessage = isHomeMessage && message.senderId === id;
          if (isMyMessage) return prev;

          const isMyPrivateMessage =
            message.isPrivate &&
            message.privateMessageReceivers?.some(
              (receiver) => receiver._id === id,
            );
          if (!isMyPrivateMessage) return prev;

          handleToUpdateCacheMessage(cache, message);
        },
      });
    } else {
      subscribeToMore({
        document: SUBSCRIBE_SPACE_MESSAGE,
        variables: { tenantId: tenant, space: space },
        updateQuery: (
          prev: SpaceMessageQuery,
          {
            subscriptionData,
          }: { subscriptionData: { data: OnSpaceMessageSubscription } },
        ) => {
          if (!subscriptionData) return prev;
          if (!subscriptionData.data) return prev;
          const message = (subscriptionData.data as OnSpaceMessageSubscription)
            ?.onCreateMessageBySpaceId;
          const isMyMessage = message.senderId === id;
          if (isMyMessage) return prev;

          const isNotMyPrivateMessage =
            message.isPrivate &&
            message.privateMessageReceivers &&
            message.privateMessageReceivers.length > 0 &&
            !message.privateMessageReceivers.some(
              (receiver) => receiver._id === id,
            );
          // console.log(isNotMyPrivateMessage, message);
          if (isNotMyPrivateMessage) return prev;

          //addMessageToThread(cache, data?.createMessage);
          handleToUpdateCacheMessage(cache, message);
        },
      });
    }
  }, [
    cache,
    handleToUpdateCacheMessage,
    id,
    isHome,
    space,
    subscribeToMore,
    tenant,
  ]);
  return onSubscribe;
};

export default useSubscribe;
