import { useQuery } from "@apollo/client";
import {
  GET_DIRECT_MESSAGES,
  SUBSCRIBE_DIRECT_MESSAGE,
} from "@graphql/message.graphql";
import { DirectMessagesQuery, UserQueryMessageInput } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useCallback, useRef } from "react";

const useDirectMessages = (variables: UserQueryMessageInput) => {
  const { id } = useUser();
  // const hasScrolled = useRef(false);
  // const bottom = useRef<HTMLDivElement | null>(null);

  const { data, loading, fetchMore, subscribeToMore } = useQuery(
    GET_DIRECT_MESSAGES,
    {
      variables,
      notifyOnNetworkStatusChange: true,
    },
  );

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForUser?.nextToken !== "") {
      fetchMore({
        variables: {
          ...variables,
          nextToken: data?.listMessagesForUser?.nextToken,
        },
      });
    }
  }, [data?.listMessagesForUser, fetchMore, variables]);

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBSCRIBE_DIRECT_MESSAGE,
      // FOR ONE TO ONE CONVERSATION SENDERID AND RECEIVERID SHOULD BE INTERCHANGED
      variables: {
        space: variables.space,
        senderId: variables.receiverId,
        receiverId: id,
      },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateUserMessage;
        if (!message) return prev;
        // If the current user sends message in that case to cache update event occurs. One is onCreate another one is this. We are skipping if the current user sends message
        const alreadyExist = prev.listMessagesForUser?.items?.some(
          (data) => data?._id === message?._id,
        );
        if (alreadyExist) return prev;

        const newCache: DirectMessagesQuery = {
          ...prev,
          listMessagesForUser: {
            ...prev?.listMessagesForUser,
            items: [...prev?.listMessagesForUser?.items!, message],
          },
        };
        return newCache;
      },
    });
  };

  return {
    data,
    loading,
    fetchMore: handleFetch,
    subscribeToMore: handleSubscription,
  };
};

export default useDirectMessages;
