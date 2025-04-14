"use client";
import { useParams, useRouter } from "next/navigation";
import React, { createContext, useEffect, useState } from "react";
import { useUser } from "./Auth.context";
import { useQuery, useSubscription } from "@apollo/client";
import { NOTIFICATIONS } from "@graphql/notification.graphql";
import { NotificationsQuery } from "@type/graphql";
import { addNotification } from "@graphql/cache/_notification";
import { SUBSCRIBE_MENTION } from "@graphql/mentions.graphql";
import pushNotification from "utils/ui/pushNotification";
import { useTenant } from "./Tenant.context";
import { SUBSCRIBE_CONVERSATION } from "@graphql/direct-message.graphql";
import { addConversation } from "@graphql/cache/_message";
import routes from "routes";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { getTenantImage } from "configs/images";
import { io, Socket } from "socket.io-client";
import playNotification from "utils/ui/playNotification";

type Notification = Partial<NotificationsQuery["listNotification"]>;
const DEFAULT_NOTIFICATION: Notification = {
  meetups: 0,
  rooms: 0,
  participants: 0,
  saved: 0,
  mentions: 0,
  messages: 0,
  apps: 0,
  contents: 0,
  blogs: 0,
};
interface INotificationContext {
  notification: Notification;
  onResetNotification: (key: keyof Notification) => void;
}

const NotificationContext = createContext<INotificationContext>({
  notification: DEFAULT_NOTIFICATION,
  onResetNotification: () => {},
});

const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const { id, token, tenant } = useUser();
  const { id: tenantId } = useTenant();
  const { space, room, profile } = useParams<Params>();
  // console.log(profile);
  const [notification, setNotification] = useState(DEFAULT_NOTIFICATION);

  useQuery(NOTIFICATIONS, {
    variables: {
      input: {
        space,
      },
    },
    skip: !space || !id,
    onCompleted(data) {
      setNotification(data.listNotification!);
    },
  });

  // Requesting for push notification permission
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "denied"
    ) {
      Notification.requestPermission();
    }
  }, []);

  useSubscription(SUBSCRIBE_MENTION, {
    variables: {
      space,
      targetUserId: id,
    },
    skip: !space || !id,
    onData({ client: { cache }, data }) {
      const mention = data.data?.onCreateMessageMentioned;
      if (!mention) return;

      // Updating the rightpanel mention list if available
      cache.modify({
        fields: {
          listMentions: (prevMentions, { toReference }) => {
            return {
              ...prevMentions,
              items: [toReference(mention), ...prevMentions.items],
            };
          },
        },
      });

      // Sidemenu count update
      setNotification((prev) => ({
        ...prev,
        mentions: (prev.mentions || 0) + 1,
      }));
    },
  });

  useSubscription(SUBSCRIBE_CONVERSATION, {
    variables: {
      tenantId,
      receiverId: id,
    },
    onData({ client: { cache }, data }) {
      const conversation = data.data?.onCreateDirectMessages;
      if (!conversation) return;

      addConversation(cache, conversation, {
        space,
        room: room !== "room" ? room : "",
      });

      if (!profile) {
        setNotification((prev) => ({
          ...prev,
          messages: (prev.messages || 0) + 1,
        }));
      }
      if (conversation.chatId !== profile) {
        playNotification();
      }
    },
  });

  const onResetNotification = (key: keyof Notification) => {
    setNotification((prev) => ({
      ...prev,
      [key]: 0,
    }));
  };

  return (
    <NotificationContext.Provider value={{ notification, onResetNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;

export const useNotification = () => {
  return React.useContext(NotificationContext);
};
