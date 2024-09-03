import { useApolloClient } from "@apollo/client";
import { addCommentToMedia, addMessageToThread } from "@graphql/cache/_thread";
import { SUBSCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";
import { MessageOrderType, OnSpaceMessageSubscription } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import { useCallback } from "react";

const useSubscribe = (space: string, subscribeToMore: any) => {
  const { id } = useUser();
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
        const isMyMessage = message.senderInfo?._id === id;
        if (isMyMessage) return prev;

        if (message.mediaId || message.blogId) {
          const variables: TSpaceMessageQuery = {
            order: MessageOrderType.Ascending,
            nextToken: "",
            prevToken: "",
            space,
            mediaId: message.mediaId || "",
            blogId: message.blogId || "",
          };
          addMessageToThread(cache, message);
          // addCommentToMedia(cache, message, variables);
        } else {
          addMessageToThread(cache, message);
        }
      },
    });
  }, [cache, id, space, subscribeToMore]);
  return onSubscribe;
};

export default useSubscribe;
