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
    let socket: WebSocket;
    let heartbeatInterval: NodeJS.Timeout;

    const connectSocket = () => {
      // Create a new WebSocket connection
      socket = new WebSocket(
        `${process.env.NEXT_PUBLIC_NOTIFICATION_SOCKET}/?tenantId=${tenant}&userId=${id}&type=in-app&authToken=${token}`,
      );

      // WebSocket connection established
      socket.onopen = () => {
        console.info(
          `WebSocket connection established | Connected as Tenant: ${tenant}, User: ${id}`
        );
        heartbeatInterval = setInterval(() => {
          if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ event: 'heartbeat' }));
          }
        }, 30000);
      };

      // Handle incoming messages
      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        if (message?.payload?.priority === "High") {
          playNotification(); // Play sound only for high priority messages
        }
        setNewCount((prev) => prev + 1);
        setNotifications((prev) => [message.payload, ...prev]);
      };

      // Handle socket closure (attempt reconnection after 2 minutes)
      socket.onclose = (event) => {
        console.warn('WebSocket connection closed:', event);
        // Try to reconnect after 2 minutes
        setTimeout(connectSocket, 2 * 60 * 1000); 
      };

      // Handle socket errors
      socket.onerror = (error) => {
        console.error('WebSocket error:', error);
        socket.close(); // Close the socket on error to trigger the onclose event
      };
    };

    // Initial connection
    connectSocket();

    // Cleanup function to close the socket when the component is unmounted
    return () => {
      if (socket) {
        console.info('Closing WebSocket connection...');
        socket.close();
      }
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
