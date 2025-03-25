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
  export function PusherProvider(props: PropsWithChildren<Props>) {
    const { tenantId, userId, idToken, children } = props;
    const [pusher, setPusher] = useState<Pusher | undefined>(undefined);
  
    useEffect(() => {
      const pusherInstance = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
        cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
        userAuthentication: {
          transport: "ajax",
          endpoint: pusherAuthenticationURL.href,
          params: {
            authorization: idToken,
            tenantId: tenantId,
          },
        },
        channelAuthorization: {
          transport: "ajax",
          endpoint: pusherAuthenticationURL.href,
          params: {
            authorization: idToken,
            tenantId: tenantId,
          },
        },
      });
      pusherInstance.signin();
      setPusher(pusherInstance);
    }, [tenantId, idToken, setPusher]);
  
    return (
      <PusherContext.Provider
        value={{
          instance: pusher,
        }}
      >
        {children}
      </PusherContext.Provider>
    );
  }
  