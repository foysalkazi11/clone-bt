import { useEffect, useRef } from "react";
import Pusher, { Channel } from "pusher-js";

/** 🔹 DMMeet Actions */
export enum DMMeetActions {
  Start = "start",
  Join = "join",
  Leave = "leave",
  Message = "message",
  End = "end",
}

/** 🔹 DMMeet Event Payload */
export interface DMMeetEvent {
  action: DMMeetActions;
  meetingId: string;
  from: string;
  to?: string;
  message?: string;
  timestamp?: number;
}

/** 🔹 Typed DMMeet Events */
export interface DMMeetPusherEvents {
  "dmmeet.start": DMMeetEvent;
  "dmmeet.join": DMMeetEvent;
  "dmmeet.leave": DMMeetEvent;
  "dmmeet.message": DMMeetEvent;
  "dmmeet.end": DMMeetEvent;
}

type DMMeetEventName = keyof DMMeetPusherEvents;
type DMMeetCallback<K extends DMMeetEventName> = (data: DMMeetPusherEvents[K]) => void;
type DMMeetCallbackMap = Partial<{ [K in DMMeetEventName]: DMMeetCallback<K> }>;

interface UseDMMeetProps {
  channelName: string;
  callbacks: DMMeetCallbackMap;
}

export function usePusherDMMeetNotifications({ channelName, callbacks }: UseDMMeetProps) {
  const pusherRef = useRef<Pusher>();
  const channelRef = useRef<Channel>();

  useEffect(() => {
    const pusher = new Pusher(process.env.REACT_APP_PUSHER_KEY!, {
      cluster: process.env.REACT_APP_PUSHER_CLUSTER!,
     // encrypted: true,
    });

    const channel = pusher.subscribe(channelName);
    pusherRef.current = pusher;
    channelRef.current = channel;

    const events: DMMeetEventName[] = [
      "dmmeet.start",
      "dmmeet.join",
      "dmmeet.leave",
      "dmmeet.message",
      "dmmeet.end",
    ];

    events.forEach((event) => {
      const handler = callbacks[event];
      if (handler) {
        channel.bind(event, handler);
      }
    });

    return () => {
      events.forEach((event) => {
        channel.unbind(event);
      });
      pusher.unsubscribe(channelName);
      pusher.disconnect();
    };
  }, [channelName, callbacks]);

  const sendDMMeetEvent = async (
    event: DMMeetEventName,
    payload: DMMeetPusherEvents[typeof event]
  ) => {
    await fetch("/api/pusher/send-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel: channelName, event, payload }),
    });
  };

  return { sendDMMeetEvent };
}
