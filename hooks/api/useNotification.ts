import { useQuery, useSubscription } from "@apollo/client";
import { addConversation } from "@graphql/cache/_message";
import { addNotification } from "@graphql/cache/_notification";
import { SUBSCRIBE_MENTION } from "@graphql/mentions.graphql";
import {
  GET_CONVERSATION,
  SUBSCRIBE_CONVERSATION,
} from "@graphql/message.graphql";
import { NOTIFICATIONS } from "@graphql/notification.graphql";
import { useUser } from "context/Auth.context";

const useNotification = (space: string) => {
  const { id } = useUser();

  // Add push notification for new message
  if (
    typeof window !== "undefined" &&
    "Notification" in window &&
    Notification.permission === "denied"
  ) {
    Notification.requestPermission();
  }

  useQuery(NOTIFICATIONS, {
    variables: {
      input: {
        space,
      },
    },
  });

  useSubscription(SUBSCRIBE_CONVERSATION, {
    variables: {
      space,
      targetUserId: id,
    },
    onData({ client: { cache }, data }) {
      const conversation = data.data?.onUserMessageCreatedByParticipant;
      if (!conversation) return;

      addNotification(cache, space, "messages");
      addConversation(cache, space, conversation);
    },
  });

  useSubscription(SUBSCRIBE_MENTION, {
    variables: {
      space,
      targetUserId: id,
    },
    onData({ client: { cache }, data }) {
      const conversation = data.data?.onCreateMessageMentioned;
      if (!conversation) return;

      addNotification(cache, space, "mentions");

      cache.modify({
        fields: {
          listMentions: (prevMentions, { toReference }) => {
            console.log(prevMentions);
            return {
              ...prevMentions,
              items: [toReference(conversation), ...prevMentions.items],
            };
          },
        },
      });
    },
  });

  // console.log(data, mention);
};

export default useNotification;
