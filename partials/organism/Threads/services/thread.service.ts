import { useApolloClient, useMutation, useQuery } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { TThreadReply } from "@atomic/molecules/Post/Post.component";
import { addMessageToThread } from "@graphql/cache/_thread";
import {
  CREATE_POST,
  DELETE_POST,
  EDIT_POST,
  GET_SPACE_MESSAGES,
  SUBCRIBE_SPACE_MESSAGE,
} from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "hooks/useSpace";
import { useSearchParams } from "next/navigation";
import { useCallback } from "react";
import getTimestamp from "utils/date/getTimestamp";

export const useThread = () => {
  const { id: spaceId } = useSpace();
  const { id } = useUser();
  const { cache } = useApolloClient();

  const searchParams = useSearchParams();
  const user = searchParams.get("user") ?? "";

  const { data, fetchMore, subscribeToMore } = useQuery(GET_SPACE_MESSAGES, {
    variables: { nextToken: "", space: spaceId, user },
    notifyOnNetworkStatusChange: true,
  });

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForSpace?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForSpace?.nextToken,
        },
      });
    }
  }, [data?.listMessagesForSpace?.nextToken, fetchMore]);

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space: spaceId },
      //@ts-ignore -> For not returning anything in updateQuery
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        // For my own message cache shouldn't update for websocket ping
        const isMyMessage = message.senderProfile?._id === id;
        if (isMyMessage) return prev;

        addMessageToThread(cache, message);
      },
    });
  };

  return [data?.listMessagesForSpace, handleFetch, handleSubscription] as const;
};
