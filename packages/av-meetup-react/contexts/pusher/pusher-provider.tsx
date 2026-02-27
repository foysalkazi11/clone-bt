import { PropsWithChildren, useEffect, useRef, useState } from "react";
import Pusher, { Channel } from "pusher-js";
import { PusherContext } from "./pusher-context";
Pusher.logToConsole = true;
// if (typeof process !== "undefined" && process.env.NODE_ENV === "development") {
//   Pusher.logToConsole = true;
// }

const pusherAuthenticationURL = new URL(
  "/pusher/authentication",
  process.env.NEXT_PUBLIC_AV_MEETUP_URI,
);

interface Props {
  tenantId?: string;
  userId?: string;
  idToken?: string;
}

const PusherProvider = (props: PropsWithChildren<Props>) => {
  const { tenantId, userId, idToken, children } = props;
  const [pusher, setPusher] = useState<Pusher | undefined>(undefined);
  const [channel, setChannel] = useState<Channel | undefined>(undefined);

  const initPusher = useRef(
    (tenant?: string, token?: string, identity?: string) => {
      if (pusher) {
        pusher.disconnect();
      }
      if (channel) {
        channel.disconnect();
      }
      const pusherInstance = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
        cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
        wsHost: process.env.NEXT_PUBLIC_PUSHER_HOST!,
        forceTLS: true,
        enabledTransports: ["ws", "wss"],
        userAuthentication:
          tenant && token
            ? {
                transport: "ajax",
                endpoint: pusherAuthenticationURL.href,
                params: {
                  authorization: token,
                  tenantId: tenant,
                },
              }
            : undefined,
        channelAuthorization:
          tenant && token
            ? {
                transport: "ajax",
                endpoint: pusherAuthenticationURL.href,
                params: {
                  authorization: token,
                  tenantId: tenant,
                },
              }
            : undefined,
      });
      pusherInstance.signin();
      const currentChannel = pusherInstance.subscribe(`user-${identity}`);
      setPusher(pusherInstance);
      setChannel(currentChannel);
    },
  );

  useEffect(() => {
    initPusher.current(tenantId, idToken, userId);
  }, [tenantId, idToken, userId, setPusher]);

  return (
    <PusherContext.Provider
      value={{
        instance: pusher,
        channel: channel,
        update: initPusher.current,
        userId: props.userId,
      }}
    >
      {children}
    </PusherContext.Provider>
  );
};

export { PusherProvider };
