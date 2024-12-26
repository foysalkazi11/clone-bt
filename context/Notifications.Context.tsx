"use client";
import React, { createContext, useEffect, useState } from "react";
import { useUser } from "./Auth.context";
import { notification } from "library/axios";
import playNotification from "utils/ui/playNotification";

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
  const { id, token, tenant } = useUser();
  const [newCount, setNewCount] = useState(0);
  const [notifications, setNotifications] = useState<INotification[]>([]);

  useEffect(() => {
    // Check if the required variables are available
    if (!token || !tenant) {
      console.warn("Token or tenant is missing.");
      return;
    }

    const fetchNotifications = async () => {
      try {
        const res = await notification.get("/notifications", {
          headers: {
            Authorization: token,
            "x-service-tenant": tenant,
          },
        });
        setNotifications(res.data.data.notifications);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    fetchNotifications();
  }, [tenant, token]);

  useEffect(() => {
    const socket = new WebSocket(
      `${process.env.NEXT_PUBLIC_NOTIFICATION_SOCKET}/?tenantId=${tenant}&userId=${id}&type=in-app&authToken=${token}`,
    );
    socket.onopen = () => {
      console.info(
        `WebSocket connection established | Connected as Tenant: ${tenant}, User: ${id}`,
      );
    };
    socket.onmessage = (event) => {
      playNotification();
      setNewCount((prev) => prev + 1);
      const message = JSON.parse(event.data);
      console.log(message);
      setNotifications((prev) => [message.payload, ...prev]);
    };
  }, [id, tenant, token]);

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

interface Action {
  label: string;
  action_url: string;
  _id: string;
}
export interface INotification {
  _id: string;
  target: string;
  type: string;
  subtype: string;
  title: string;
  message: string;
  timestamp: string;
  priority: string;
  actions: Action[];
  metadata: Record<string, unknown>;
  createdAt: string;
  read_status: boolean;
}
