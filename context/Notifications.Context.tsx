"use client";
import React, { createContext, useEffect, useState } from "react";
import { useUser } from "./Auth.context";
import { notification } from "library/axios";
import playNotification from "utils/ui/playNotification";
import { io, Socket } from "socket.io-client";
import { v4 as uuidv4 } from "uuid";
// import useCallNotification from "./Notification/useCallNotification";
// import Call from "@atomic/organism/Alert/Call.component";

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

  useEffect(() => {
    let socket: Socket;

    let windowId = sessionStorage.getItem("notifyWindowId");
    if (!windowId) {
      windowId = uuidv4();
      sessionStorage.setItem("notifyWindowId", windowId);
    }

    const connectSocket = () => {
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
          windowId: windowId,
        },
      });

      // Socket.IO connection established
      socket.on("connect", () => {
        console.info(
          `Socket.IO connection established | Connected as Tenant: ${tenant}, User: ${id}`,
        );
      });

      // Handle incoming messages
      socket.on("notification", (message) => {
        // console.log(message);
        if (message?.payload?.priority === "High") {
          playNotification();
        }
        setNewCount((prev) => prev + 1);
        setNotifications((prev) => [message.payload, ...prev]);
      });

      // Handle socket disconnection (attempt reconnection after 2 minutes)
      socket.on("disconnect", (reason) => {
        console.warn("Socket.IO connection disconnected:", reason);
      });

      // Handle socket errors
      socket.on("error", (error) => {
        console.error("Socket.IO error:", error);
        socket.disconnect(); // Disconnect the socket on error to trigger the disconnect event
      });
    };

    // Initial connection
    connectSocket();

    // Cleanup function to close the socket when the component is unmounted
    return () => {
      if (socket) {
        console.info("Closing Socket.IO connection...");
        socket.disconnect();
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
      {/* <Call /> called this component within meetup content so that it got meet state */}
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
