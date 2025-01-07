"use client";
import React, { createContext, useEffect, useState } from "react";
import { useUser } from "./Auth.context";
import { notification } from "library/axios";
import playNotification from "utils/ui/playNotification";
import { io, Socket } from "socket.io-client";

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
    let socket: Socket;
    let heartbeatInterval: NodeJS.Timeout;

    const connectSocket = () => {
      try {
        // Create a new Socket.IO connection
        socket = io(process.env.NEXT_PUBLIC_NOTIFICATION_SOCKET, {
          reconnectionAttempts: 5, // Max number of reconnection attempts
          reconnectionDelay: 1000, // Delay between attempts (in milliseconds)
          reconnectionDelayMax: 5000, // Max delay time for reconnections
          query: {
            tenantId: tenant,
            userId: id,
            type: "in-app",
            authToken: token,
          },
        });

        // Socket.IO connection established
        socket.on("connect", () => {
          console.info(
            `Socket.IO connection established | Connected as Tenant: ${tenant}, User: ${id}`,
          );
          heartbeatInterval = setInterval(() => {
            socket.emit("heartbeat");
          }, 30000);
        });

        // Handle incoming messages
        socket.on("message", (message) => {
          if (message?.payload?.priority === "High") {
            playNotification(); // Play sound only for high priority messages
          }
          setNewCount((prev) => prev + 1);
          setNotifications((prev) => [message.payload, ...prev]);
        });

        // Handle socket disconnection (attempt reconnection after 2 minutes)
        socket.on("disconnect", (reason) => {
          console.warn("Socket.IO connection disconnected:", reason);
          clearInterval(heartbeatInterval); // Clear the heartbeat interval
          // Try to reconnect after 30 seconds
          setTimeout(connectSocket, 30 * 1000);
        });

        // Handle socket errors
        socket.on("error", (error) => {
          console.error("Socket.IO error:", error);
          socket.disconnect(); // Disconnect the socket on error to trigger the disconnect event
        });
      } catch (error) {
        console.error("Error connecting socket:", error);
      }
    };

    // Initial connection
    connectSocket();

    // Cleanup function to close the socket when the component is unmounted
    return () => {
      if (socket) {
        console.info("Closing Socket.IO connection...");
        socket.disconnect();
      }
      clearInterval(heartbeatInterval);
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
