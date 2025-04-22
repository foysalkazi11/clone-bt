import { makeVar, useQuery, useSubscription } from "@apollo/client";
import {
  GET_ACTIVITY_STATUS,
  SUBSCRIBE_USER_STATUS,
} from "@graphql/notification.graphql";
import { useCallback, useEffect, useRef, useState } from "react";
import { ITenantUser } from "utils/server/getUser";

export const userStatus = makeVar<{
  [key: string]: { online: boolean; isInMeet: boolean };
}>({});

const breakInterval = 4 * 60 * 1000; // Heartbeat every 4 minutes
const inactivityLimit = 4 * 60 * 60 * 1000; // 1 hours minutes of inactivity to disconnect
// const inactivityLimit = 30 * 1000; // 4 hours minutes of inactivity to disconnect
const reconnectDelay = 5000; // 5 seconds delay between reconnection attempts
const maxReconnectAttempts = 3; // Maximum number of reconnection attempts

const useActivityStatus = (
  tenantId: string,
  deviceId: string,
  profile: ITenantUser,
) => {
  const { token } = profile;
  const socketRef = useRef<WebSocket | null>(null);
  const lastActivityRef = useRef(Date.now());
  const heartbeatInterval = useRef<NodeJS.Timeout | null>(null);
  const inactivityTimeout = useRef<NodeJS.Timeout | null>(null);
  const connectingRef = useRef(false);
  const reconnectAttemptsRef = useRef(0);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialMount = useRef(true);
  const isBrowserActiveRef = useRef(true);

  // Function to check if the browser is active (any tab/window is active)
  const checkBrowserActive = useCallback(() => {
    // We can use a combination of checks:
    // 1. document.hasFocus() - checks if the document has focus
    // 2. !document.hidden - checks if the document is visible
    // Additional fallback: check for recent user activity

    const isActive =
      document.hasFocus() ||
      !document.hidden ||
      Date.now() - lastActivityRef.current < 5 * 30 * 1000; // 5 minutes of recent activity

    console.log("Browser active status:", isActive);

    isBrowserActiveRef.current = isActive;
    return isActive;
  }, []);

  // Close the socket connection cleanly
  const closeConnection = useCallback(() => {
    if (heartbeatInterval.current) {
      clearInterval(heartbeatInterval.current);
      heartbeatInterval.current = null;
    }

    if (inactivityTimeout.current) {
      clearTimeout(inactivityTimeout.current);
      inactivityTimeout.current = null;
    }

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (
      socketRef.current &&
      (socketRef.current.readyState === WebSocket.OPEN ||
        socketRef.current.readyState === WebSocket.CONNECTING)
    ) {
      socketRef.current.close();
    }

    socketRef.current = null;
    connectingRef.current = false;
    reconnectAttemptsRef.current = 0;
  }, []);

  // Reset inactivity timer
  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimeout.current) clearTimeout(inactivityTimeout.current);

    inactivityTimeout.current = setTimeout(() => {
      // Only close connection if truly inactive for the specified limit
      if (Date.now() - lastActivityRef.current > inactivityLimit) {
        closeConnection();
      }
    }, inactivityLimit);
  }, [closeConnection]);

  const connectSocket = useCallback(() => {
    // Don't attempt to connect if:
    // - Required params are missing
    // - Already connected
    // - Currently attempting to connect
    // - Exceeded max reconnection attempts
    // - Browser isn't active
    if (
      !tenantId ||
      !token ||
      !deviceId ||
      (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) ||
      connectingRef.current ||
      reconnectAttemptsRef.current >= maxReconnectAttempts ||
      !checkBrowserActive()
    ) {
      return null;
    }

    connectingRef.current = true;

    // Create new WebSocket connection
    const ws = new WebSocket(
      `${process.env.NEXT_PUBLIC_ACTIVITY_SOCKET}/?tenant=${tenantId}&authToken=${token}&deviceId=${deviceId}`,
    );

    // Connection opened successfully
    ws.onopen = () => {
      console.log("Activity status WebSocket connected");
      connectingRef.current = false;
      reconnectAttemptsRef.current = 0; // Reset reconnect attempts on success

      socketRef.current = ws;

      // Set up heartbeat interval with browser activity check
      if (heartbeatInterval.current) clearInterval(heartbeatInterval.current);

      heartbeatInterval.current = setInterval(() => {
        const now = Date.now();
        const inactiveTooLong = now - lastActivityRef.current > inactivityLimit;
        const isBrowserActive = checkBrowserActive();

        if (
          ws.readyState === WebSocket.OPEN &&
          isBrowserActive &&
          !inactiveTooLong
        ) {
          ws.send(
            JSON.stringify({
              action: "message",
              type: "heartbeat",
              message: "ping",
            }),
          );
        }
      }, breakInterval);

      // Reset inactivity timer
      resetInactivityTimer();
    };

    // Handle connection error
    ws.onerror = (error) => {
      console.error("WebSocket connection error:", error);
      if (ws.readyState !== WebSocket.CLOSED) {
        ws.close();
      }
    };

    // Connection closed
    ws.onclose = (event) => {
      console.log("WebSocket connection closed:", event.code, event.reason);

      // Clean up intervals
      if (heartbeatInterval.current) {
        clearInterval(heartbeatInterval.current);
        heartbeatInterval.current = null;
      }

      connectingRef.current = false;

      // Try to reconnect if the browser is active and we haven't exceeded max attempts
      if (
        checkBrowserActive() &&
        reconnectAttemptsRef.current < maxReconnectAttempts
      ) {
        reconnectAttemptsRef.current += 1;

        console.log(
          `Attempting to reconnect (${reconnectAttemptsRef.current}/${maxReconnectAttempts})...`,
        );

        // Implement exponential backoff for reconnection
        const delay =
          reconnectDelay * Math.pow(2, reconnectAttemptsRef.current - 1);

        reconnectTimeoutRef.current = setTimeout(() => {
          if (checkBrowserActive()) {
            connectSocket();
          }
        }, delay);
      } else if (reconnectAttemptsRef.current >= maxReconnectAttempts) {
        console.log("Maximum reconnection attempts reached");
      }

      socketRef.current = null;
    };

    return ws;
  }, [tenantId, token, deviceId, checkBrowserActive, resetInactivityTimer]);

  // Handle user activity to reset the inactivity timer and reconnect if needed
  const handleUserActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
    console.log(
      `${(Date.now() - lastActivityRef.current) / 1000} seconds ago`,
      `Current time: ${new Date().toLocaleString()}`,
    );
    resetInactivityTimer();

    // If the socket is closed and we're not already connecting, try reconnecting
    if (
      (!socketRef.current ||
        (socketRef.current.readyState !== WebSocket.OPEN &&
          socketRef.current.readyState !== WebSocket.CONNECTING)) &&
      !connectingRef.current &&
      reconnectAttemptsRef.current < maxReconnectAttempts
    ) {
      console.log("Reconnecting to WebSocket...");
      connectSocket();
    }
  }, [connectSocket, resetInactivityTimer]);

  // This function runs regularly to check browser activity status
  const monitorBrowserActivity = useCallback(() => {
    const isActive = checkBrowserActive();

    // If browser became active and socket is disconnected, try to reconnect
    if (
      isActive &&
      (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) &&
      !connectingRef.current &&
      reconnectAttemptsRef.current < maxReconnectAttempts
    ) {
      connectSocket();
    }

    // Update the last activity timestamp if active
    if (isActive) {
      lastActivityRef.current = Date.now();
    }
  }, [checkBrowserActive, connectSocket]);

  // Set up event listeners to detect user activity
  useEffect(() => {
    if (!tenantId || !token || !deviceId) return;

    // Only connect on initial mount, not on re-renders
    if (isInitialMount.current) {
      isInitialMount.current = false;
      connectSocket();
    }

    // // Add browser-wide activity event listeners
    // window.addEventListener("mousemove", handleUserActivity);
    // window.addEventListener("mousedown", handleUserActivity);
    // window.addEventListener("keydown", handleUserActivity);
    // window.addEventListener("touchstart", handleUserActivity);
    // window.addEventListener("scroll", handleUserActivity);
    window.addEventListener("focus", handleUserActivity);
    window.removeEventListener("blur", handleUserActivity);
    window.removeEventListener("visibilitychange", handleUserActivity);

    // Set up periodic check of browser activity status
    const activityCheckInterval = setInterval(
      monitorBrowserActivity,
      5 * 30 * 1000,
    ); // Every 5 minutes

    // Cleanup on component unmount or when dependencies change
    return () => {
      closeConnection();
      // window.removeEventListener("mousemove", handleUserActivity);
      // window.removeEventListener("mousedown", handleUserActivity);
      // window.removeEventListener("keydown", handleUserActivity);
      // window.removeEventListener("touchstart", handleUserActivity);
      // window.removeEventListener("scroll", handleUserActivity);
      window.removeEventListener("focus", handleUserActivity);
      window.removeEventListener("blur", handleUserActivity);
      window.removeEventListener("visibilitychange", handleUserActivity);
      clearInterval(activityCheckInterval);
    };
  }, [
    tenantId,
    token,
    deviceId,
    connectSocket,
    handleUserActivity,
    monitorBrowserActivity,
    closeConnection,
  ]);

  // GraphQL Query: Fetch all users' activity status
  useQuery(GET_ACTIVITY_STATUS, {
    skip: !tenantId,
    onCompleted(data) {
      if (data?.getUsersStatus?.users) {
        const users = JSON.parse(data.getUsersStatus.users);
        userStatus(users);
      }
    },
  });

  // GraphQL Subscription: Listen for updates on user online status
  useSubscription(SUBSCRIBE_USER_STATUS, {
    variables: { tenantId },
    skip: !tenantId,
    onData({ data }) {
      const status = data.data?.onUpdateUserStatus;
      if (!status?.userId) return;

      userStatus({
        ...userStatus(),
        [status.userId]: {
          online: status.online || false,
          isInMeet: status.isInMeet || false,
        },
      });
    },
  });

  // Return current socket status for component usage
  const [socketState, setSocketState] = useState<WebSocket | null>(null);

  useEffect(() => {
    // Update the state socket only when the ref changes
    const updateSocketState = () => {
      if (socketRef.current !== socketState) {
        setSocketState(socketRef.current);
      }
    };

    // Initial update
    updateSocketState();

    // Set up an interval to update the state for the return value
    const updateInterval = setInterval(updateSocketState, 1000);

    return () => clearInterval(updateInterval);
  }, [socketState]);

  return socketState;
};

export default useActivityStatus;
