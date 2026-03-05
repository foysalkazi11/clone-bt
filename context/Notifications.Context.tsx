"use client";
import React, { createContext, useCallback, useEffect, useState } from "react";
import { useUser } from "./Auth.context";
import { notification } from "library/axios";
import playNotification from "utils/ui/playNotification";
import { usePusherNotificationChannel } from "./Notification/usePusherNotificationChannel";
import type { INotification } from "./Notification/notification.types";

interface INotificationsContext {
  newCount: number;
  newCountReset: () => void;
  notifications: INotification[];
}

const NotificationsContext = createContext<INotificationsContext>({
  newCount: 0,
  newCountReset: () => {},
  notifications: [],
});

const NotificationsProvider = ({ children }: { children: React.ReactNode }) => {
  const { token, tenant } = useUser();
  const [newCount, setNewCount] = useState(0);
  const [notifications, setNotifications] = useState<INotification[]>([]);

  useEffect(() => {
    if (!token || !tenant) return;

    const fetchNotifications = async () => {
      try {
        const res = await notification.get("/notifications", {
          headers: {
            Authorization: token,
            "x-service-tenant": tenant,
          },
        });
        setNotifications(res.data.data.notifications ?? []);
      } catch (error: unknown) {
        const isNetworkError =
          typeof error === "object" &&
          error !== null &&
          "code" in error &&
          (error as { code?: string }).code === "ERR_NETWORK";
        if (isNetworkError) {
          console.warn(
            "Notifications fetch failed (network). Check NEXT_PUBLIC_NOTIFICATION_ENDPOINT and CORS.",
          );
        } else {
          console.error("Error fetching notifications:", error);
        }
      }
    };

    fetchNotifications();
  }, [tenant, token]);

  const handlePusherNotification = useCallback((payload: INotification) => {
    if (payload?.priority?.toLowerCase() === "high") {
      playNotification();
    }
    setNewCount((prev) => prev + 1);
    setNotifications((prev) => [payload, ...prev]);
  }, []);

  usePusherNotificationChannel(handlePusherNotification);

  const newCountReset = () => {
    setNewCount(0);
  };

  return (
    <NotificationsContext.Provider
      value={{ notifications, newCount, newCountReset }}
    >
      {children}
    </NotificationsContext.Provider>
  );
};

export default NotificationsProvider;

export const useNotifications = () => {
  return React.useContext(NotificationsContext);
};

export type { INotification } from "./Notification/notification.types";
