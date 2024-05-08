import { makeVar, useQuery, useSubscription } from "@apollo/client";
import { GET_ACTIVITY_STATUS, SUBSCRIBE_USER_STATUS } from "@graphql/notification.graphql";
import { useUser } from "context/Auth.context";
import { useEffect, useRef } from "react";

export const userStatus = makeVar<{ [key: string]: boolean }>({});

const useActivitiyStatus = (tenantId: string) => {
  const { token, id: userId } = useUser();

  useQuery(GET_ACTIVITY_STATUS, {
    onCompleted(data) {
      if (data && data.getUsersStatus?.users) {
        const users = JSON.parse(data.getUsersStatus?.users);
        userStatus(users);
      }
    },
  });

  useSubscription(SUBSCRIBE_USER_STATUS, {
    variables: {
      tenantId,
    },
    onData({ data }) {
      const status = data.data?.onUpdateUserStatus;
      if (!status || !status.userId) return;
      userStatus({
        ...userStatus(),
        [status.userId]: status?.online ?? false,
      });
    },
  });

  const socketRef = useRef<WebSocket>();
  useEffect(() => {
    let socket = socketRef.current;
    if (socket || token === process.env.NEXT_PUBLIC_TOKEN || tenantId === "" || userId === "") return;

    let interval: NodeJS.Timeout;

    socket = new WebSocket(
      `wss://urp4qt0wxb.execute-api.us-east-1.amazonaws.com/prod/?tenant=${tenantId}&authToken=${token}`,
    );

    socket.onopen = () => {
      interval = setInterval(() => {
        if (!socket) return;

        const channelOpen = socket && socket.readyState === WebSocket.OPEN;
        if (channelOpen) {
          socket.send(JSON.stringify({ action: "message", type: "heartbeat", message: "send heartbeat " }));
        } else {
          socket.close();
        }
      }, 1000);
    };

    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, [userId, tenantId, token]);
};

export default useActivitiyStatus;
