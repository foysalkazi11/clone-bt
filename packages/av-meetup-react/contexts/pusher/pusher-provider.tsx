import {
    PropsWithChildren,
    useCallback,
    useEffect,
    useRef,
    useState,
  } from "react";
  import Pusher from "pusher-js";
  import { fetchAuthSession } from "aws-amplify/auth";
  import { PusherContext } from "@av-meetup-react/contexts/pusher/pusher-context";  

const pusherAuthenticationURL = new URL(
  "/meetup/pusher-authentication",
  process.env.NEXT_PUBLIC_AV_MEETUP_URI,
);

interface Props {
  tenantId?: string;
  userId?: string;
  idToken: string;
}

const PusherProvider = (props: PropsWithChildren<Props>) => {
  const { tenantId, userId, idToken, children } = props;
  const [pusher, setPusher] = useState<Pusher | undefined>(undefined);

  const initPusher = useRef((tenant?: string, token?: string) => {
    if (pusher) {
      pusher.disconnect();
    }
    const pusherInstance = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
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
    setPusher(pusherInstance);
  });

  useEffect(() => {
    initPusher.current(tenantId, idToken);
  }, [tenantId, idToken, setPusher]);

  return (
    <PusherContext.Provider
      value={{
        instance: pusher,
        update: initPusher.current,
      }}
    >
      {children}
    </PusherContext.Provider>
  );
};

export { PusherProvider };
