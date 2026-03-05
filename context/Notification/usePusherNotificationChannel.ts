import { useEffect, useRef } from "react";
import Pusher from "pusher-js";
import { useUser } from "context/Auth.context";
import {
  getNotificationChannelName,
  getPusherAuthEndpoint,
  NOTIFICATION_EVENT,
} from "./pusherNotification.config";
import type { INotification } from "./notification.types";

if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  Pusher.logToConsole = true;
}

export type PusherNotificationPayload = { payload?: INotification } | INotification;

function normalizePayload(data: PusherNotificationPayload): INotification | null {
  if (!data) return null;
  const payload = "payload" in data && data.payload ? data.payload : data;
  return payload && typeof payload === "object" && "title" in payload
    ? (payload as INotification)
    : null;
}

export function usePusherNotificationChannel(
  onNotification: (notification: INotification) => void
) {
  const { id, token, tenant } = useUser();
  const callbackRef = useRef(onNotification);
  callbackRef.current = onNotification;

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_PUSHER_KEY;
    const cluster = process.env.NEXT_PUBLIC_PUSHER_CLUSTER;
    if (!key || !cluster || !id) return;

    const authEndpoint = getPusherAuthEndpoint();
    const pusher = new Pusher(key, {
      cluster,
      ...(authEndpoint &&
        token &&
        tenant && {
          channelAuthorization: {
            transport: "ajax",
            endpoint: authEndpoint,
            params: { authorization: token, tenantId: tenant },
          },
        }),
    });

    const channelName = getNotificationChannelName(id);
    const channel = pusher.subscribe(channelName);

    const handler = (data: PusherNotificationPayload) => {
      const notification = normalizePayload(data);
      if (notification) callbackRef.current(notification);
    };

    channel.bind(NOTIFICATION_EVENT, handler);

    return () => {
      channel.unbind(NOTIFICATION_EVENT, handler);
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [id, token, tenant]);
}
