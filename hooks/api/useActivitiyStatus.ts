import { makeVar, useQuery, useSubscription } from "@apollo/client";
import {
  GET_ACTIVITY_STATUS,
  SUBSCRIBE_USER_STATUS,
} from "@graphql/notification.graphql";
import { useEffect, useRef, useState } from "react";
import { ITenantUser } from "utils/server/getUser";

export const userStatus = makeVar<{ [key: string]: {online: boolean, isInMeet: boolean} }>({});

const breakInterval = 2 * 60 * 1000;


const useActivitiyStatus = (tenantId: string, deviceId: string, profile: ITenantUser) => {
  const { token, id: userId } = profile;
 
  const [socket, setSocket] = useState<WebSocket | null>(null);

  // To get all users activity status
  useQuery(GET_ACTIVITY_STATUS, {
    skip: !tenantId,
    onCompleted(data) {
      if (data && data.getUsersStatus?.users) {
        const users = JSON.parse(data.getUsersStatus?.users);
        
        userStatus(users);
      }
    },
  });

  // To get notified whenever someone is online
  useSubscription(SUBSCRIBE_USER_STATUS, {
    variables: {
      tenantId,
    },
    skip: !tenantId,
    onData({ data }) {
      const status = data.data?.onUpdateUserStatus;
      if (!status || !status.userId) return;
      userStatus({
        ...userStatus(),
        [status.userId]: {
          online: status.online || false,
          isInMeet: status.isInMeet || false,
        },
      });
    },
  });

  // To make myself available online
  useEffect(() => {
    if (!tenantId) return;
    let interval: NodeJS.Timeout;

    const socket = new WebSocket(
      `${process.env.NEXT_PUBLIC_ACTIVITY_SOCKET}/?tenant=${tenantId}&authToken=${token}&deviceId=${deviceId}`,
    );

    socket.onopen = () => {
      interval = setInterval(() => {
        if (!socket) return;

        const channelOpen = socket && socket.readyState === WebSocket.OPEN;
        if (channelOpen) {
          socket.send(
            JSON.stringify({
              action: "message",
              type: "heartbeat",
              message: "ping",
            }),
          );
        }
      }, breakInterval);
    };

    setSocket(socket);

    // Cleanup on component unmount
    return () => {
      clearInterval(interval);
      socket.close();
    };
  }, [deviceId, userId, tenantId, token]);

  return socket;
};

export default useActivitiyStatus;

/**
 * Logout
 * Close socket.send when browser is minimized
 *--- Browser inactive for more than 10 minutes
 *--- Reconnect on API REQUEST
 */
