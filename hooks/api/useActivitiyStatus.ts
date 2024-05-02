import { makeVar, useMutation, useQuery, useSubscription } from "@apollo/client";
import { GET_ACTIVITY_STATUS, SET_USER_STATUS, SUBSCRIBE_USER_STATUS } from "@graphql/notification.graphql";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useEffect, useMemo, useRef } from "react";

export const userStatus = makeVar<{ [key: string]: boolean }>({});

const useActivitiyStatus = (tenantId: string) => {
  const { token } = useUser();

  useQuery(GET_ACTIVITY_STATUS, {
    onCompleted(data) {
      if (data && data.getUsersStatus?.users) {
        const users = JSON.parse(data.getUsersStatus?.users);
        userStatus(users);
        console.log(users);
      }
    },
  });

  useSubscription(SUBSCRIBE_USER_STATUS, {
    variables: {
      tenantId,
    },
    onData({ data }) {
      const status = data.data?.onUpdateUserStatus;
      console.log(status);
      if (!status || !status.userId) return;
      console.log(status);
      userStatus({
        ...userStatus(),
        [status.userId]: status?.online ?? false,
      });
    },
  });

  const socketRef = useRef<WebSocket>();
  useEffect(() => {
    let socket = socketRef.current;
    if (socket || token === process.env.NEXT_PUBLIC_TOKEN) return;

    socket = new WebSocket(
      `wss://urp4qt0wxb.execute-api.us-east-1.amazonaws.com/prod/?tenant=${tenantId}&authToken=${token}`,
    );
    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log(message);
    };
  }, [tenantId, token]);

  useEffect(() => {
    const socket = socketRef.current;
    setInterval(() => {
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ action: "message", type: "heartbeat", message: "send heartbeat " }));
      }
    }, 1000);
  }, []);

  // const users = useMemo(() => {
  //   if (data && data.getUsersStatus?.users) {
  //     const users = JSON.parse(data.getUsersStatus?.users);
  //     userStatus(users);
  //     return users;
  //   } else {
  //     return {};
  //   }
  // }, [data]);
};

export default useActivitiyStatus;
