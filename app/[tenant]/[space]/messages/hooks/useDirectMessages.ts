import { useQuery } from "@apollo/client";
import { GET_DIRECT_MESSAGES, SUBSCRIBE_DIRECT_MESSAGE } from "@graphql/message.graphql";
import { DirectMessagesQuery, UserQueryMessageInput } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useCallback, useRef } from "react";

const useDirectMessages = (variables: UserQueryMessageInput) => {
  const { id } = useUser();
  console.log(id);
  const hasScrolled = useRef(false);
  const bottom = useRef<HTMLDivElement | null>(null);

  const { data, fetchMore, subscribeToMore } = useQuery(GET_DIRECT_MESSAGES, {
    variables: { input: variables },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      if (!data?.listMessagesForUser) return;
      if (data?.listMessagesForUser?.items!?.length > 0 && !hasScrolled.current && bottom.current?.scrollIntoView) {
        bottom?.current?.scrollIntoView();
        hasScrolled.current = true;
      }
    },
  });

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForUser?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForUser?.nextToken,
        },
      });
    }
  }, [data, fetchMore]);

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBSCRIBE_DIRECT_MESSAGE,
      // FOR ONE TO ONE CONVERSATION SENDERID AND RECEIVERID SHOULD BE INTERCHANGED
      variables: { space: variables.space, senderId: variables.receiverId, receiverId: id },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateUserMessage;
        if (!message) return prev;
        // If the current user sends message in that case to cache update event occurs. One is onCreate another one is this. We are skipping if the current user sends message
        const alreadyExist = prev.listMessagesForUser?.items?.some((data) => data?._id === message?._id);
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

  return { data, fetchMore: handleFetch, subscribeToMore: handleSubscription, lastMessage: bottom };
};

export default useDirectMessages;
