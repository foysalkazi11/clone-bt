import { ICall } from "@atomic/organism/Alert/Call.component";
import { useUser } from "context/Auth.context";
import { useEffect } from "react";
import { io, Socket } from "socket.io-client";

export const useCallNotification = (callback?: (data: ICall) => void) => {
  const { id, token, tenant } = useUser();
  useEffect(() => {
    let socket: Socket;

    const connectSocket = () => {
      // Create a new Socket.IO connection
      socket = io(`${process.env.NEXT_PUBLIC_NOTIFICATION_SOCKET}/meeting`, {
        reconnectionAttempts: 5, // Max number of reconnection attempts
        reconnectionDelay: 1000, // Delay between attempts (in milliseconds)
        reconnectionDelayMax: 5000, // Max delay time for reconnections

        query: {
          tenantId: tenant,
          userId: id,
          type: "Meeting",
          authToken: token,
        },
      });

      // Socket.IO connection established
      socket.on("connect", () => {
        console.info(
          `Socket.IO connection established | Connected as Tenant: ${tenant}, User: ${id}`,
        );
      });

      // // Handle incoming messages
      socket.on("meetNow", (data) => {
        if (callback) callback(data.payload);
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
  }, [callback, id, tenant, token]);
};

export default useCallNotification;
