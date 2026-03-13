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

export type PusherNotificationPayload =
  | { payload?: Record<string, unknown> }
  | Record<string, unknown>
  | string;

function normalizePayload(data: PusherNotificationPayload): INotification | null {
  if (data == null) return null;
  let raw: Record<string, unknown> | null = null;
  if (typeof data === "string") {
    try {
      raw = JSON.parse(data) as Record<string, unknown>;
    } catch {
      return null;
    }
  } else if (typeof data === "object") {
    raw = "payload" in data && data.payload && typeof data.payload === "object"
      ? (data.payload as Record<string, unknown>)
      : (data as Record<string, unknown>);
  }
  if (!raw || typeof raw !== "object") return null;
  const hasContent =
    typeof raw.title === "string" || typeof raw.message === "string";
  if (!hasContent) return null;
  return {
    _id: typeof raw._id === "string" ? raw._id : undefined,
    target: typeof raw.target === "string" ? raw.target : undefined,
    type: typeof raw.type === "string" ? raw.type : undefined,
    subtype: typeof raw.subtype === "string" ? raw.subtype : undefined,
    title: typeof raw.title === "string" ? raw.title : "Notification",
    message: typeof raw.message === "string" ? raw.message : "",
    timestamp:
      typeof raw.timestamp === "string"
        ? raw.timestamp
        : new Date().toISOString(),
    priority: typeof raw.priority === "string" ? raw.priority : undefined,
    read_status:
      typeof raw.read_status === "boolean" ? raw.read_status : false,
    actions: Array.isArray(raw.actions) ? (raw.actions as INotification["actions"]) : undefined,
    metadata:
      raw.metadata && typeof raw.metadata === "object"
        ? (raw.metadata as Record<string, unknown>)
        : undefined,
    createdAt:
      typeof raw.createdAt === "string" ? raw.createdAt : raw.timestamp as string,
    icon: typeof raw.icon === "string" ? raw.icon : undefined,
    link: typeof raw.link === "string" ? raw.link : undefined,
    tag: typeof raw.tag === "string" ? raw.tag : undefined,
    badge: typeof raw.badge === "string" ? raw.badge : undefined,
    is_archived:
      typeof raw.is_archived === "boolean" ? raw.is_archived : undefined,
  } as INotification;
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

    if (process.env.NODE_ENV === "development") {
      channel.bind("pusher:subscription_succeeded", () => {
        console.info("[Pusher notification] subscribed to", channelName);
      });
      channel.bind("pusher:subscription_error", (err: unknown) => {
        console.warn("[Pusher notification] subscription error", channelName, err);
      });
    }

    const handler = (data: PusherNotificationPayload) => {
      const notification = normalizePayload(data);
      if (notification) {
        if (process.env.NODE_ENV === "development") {
          console.info("[Pusher notification] received", notification.title ?? notification.message);
        }
        callbackRef.current(notification);
      }
    };

    channel.bind(NOTIFICATION_EVENT, handler);

    return () => {
      channel.unbind(NOTIFICATION_EVENT, handler);
      if (process.env.NODE_ENV === "development") {
        channel.unbind("pusher:subscription_succeeded");
        channel.unbind("pusher:subscription_error");
      }
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [id, token, tenant]);
}
