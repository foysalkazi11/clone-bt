import { useQuery, useSubscription } from "@apollo/client";
import { addConversation } from "@graphql/cache/_message";
import { addNotification } from "@graphql/cache/_notification";
import { SUBSCRIBE_MENTION } from "@graphql/mentions.graphql";
import { SUBSCRIBE_CONVERSATION } from "@graphql/direct-message.graphql";
import { NOTIFICATIONS } from "@graphql/notification.graphql";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useRouter } from "next/navigation";
import pushNotification from "utils/ui/pushNotification";

const useNotification = (space: string) => {
  const { id } = useUser();
  const { logo, id: tenantId } = useTenant();

  const router = useRouter();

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

  // useSubscription(SUBSCRIBE_CONVERSATION, {
  //   variables: {
  //     userSpace: space,
  //     receiverId: id,
  //   },
  //   onData({ client: { cache }, data }) {
  //     const conversation = data.data?.onUserMessageCreatedByParticipant;
  //     if (!conversation) return;

  //     addNotification(cache, space, "messages");
  //     addConversation(cache, space, conversation);

  //     pushNotification({
  //       title: `${conversation.spaceInfo?.name} : ${conversation.receiverInfo?.displayName}`,
  //       body: `You have a new message`,
  //       icon: logo,
  //       tag: "message",
  //       data: `/blending/professional/participants?pointer=66b5b6a51fac717680a001ca`,
  //       onClick: (link) => router.push(link),
  //     });
  //   },
  // });

  useSubscription(SUBSCRIBE_MENTION, {
    variables: {
      space,
      targetUserId: id,
    },
    onData({ client: { cache }, data }) {
      const mention = data.data?.onCreateMessageMentioned;
      if (!mention) return;

      cache.modify({
        fields: {
          listMentions: (prevMentions, { toReference }) => {
            console.log(prevMentions);
            return {
              ...prevMentions,
              items: [toReference(mention), ...prevMentions.items],
            };
          },
        },
      });

      addNotification(cache, space, "mentions");
      pushNotification({
        title: `${mention.spaceInfo?.name} : ${mention.senderInfo?.displayName}`,
        body: `You have a new mention`,
        icon: logo,
        tag: "mention",
        data: `/blending/professional/participants?pointer=66b5b6a51fac717680a001ca`,
        onClick: (link) => router.push(link),
      });
    },
  });
};

export default useNotification;
