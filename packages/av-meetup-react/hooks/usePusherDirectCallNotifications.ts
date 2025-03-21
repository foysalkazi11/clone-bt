import { useEffect, useRef } from "react";
import Pusher, { Channel } from "pusher-js";

/** 🔹 Direct Call Actions */
export enum DirectCallActions {
  Initiated = "initiated",
  Accepted = "accepted",
  Rejected = "rejected",
  Joined = "joined",
  OnHold = "on_hold",
  ResumeRequired = "resume_required",
  Ended = "ended",
  Message = "message",
}

/** 🔹 Direct Call Event Payload */
export interface DirectCallEvent {
  action: DirectCallActions;
  callId: string;
  from: string;
  to?: string;
  message?: string;
  timestamp?: number;
}

/** 🔹 Typed Direct Call Events */
export interface DirectCallPusherEvents {
  "call.initiated": DirectCallEvent;
  "call.accepted": DirectCallEvent;
  "call.rejected": DirectCallEvent;
  "call.joined": DirectCallEvent;
  "call.on_hold": DirectCallEvent;
  "call.resume_required": DirectCallEvent;
  "call.ended": DirectCallEvent;
  "call.message": DirectCallEvent;
}

type DirectCallEventName = keyof DirectCallPusherEvents;
type DirectCallCallback<K extends DirectCallEventName> = (data: DirectCallPusherEvents[K]) => void;
type DirectCallCallbackMap = Partial<{ [K in DirectCallEventName]: DirectCallCallback<K> }>;

interface UseDirectCallProps {
  channelName: string;
  callbacks: DirectCallCallbackMap;
}

export function usePusherDirectCallNotifications({ channelName, callbacks }: UseDirectCallProps) {
  const pusherRef = useRef<Pusher>();
  const channelRef = useRef<Channel>();

  useEffect(() => {
    const pusher = new Pusher(process.env.REACT_APP_PUSHER_KEY!, {
      cluster: process.env.REACT_APP_PUSHER_CLUSTER!,
    });

    const channel = pusher.subscribe(channelName);
    pusherRef.current = pusher;
    channelRef.current = channel;

    const events: DirectCallEventName[] = [
      "call.initiated",
      "call.accepted",
      "call.rejected",
      "call.joined",
      "call.on_hold",
      "call.resume_required",
      "call.ended",
      "call.message",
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

  const sendDirectCallEvent = async (
    event: DirectCallEventName,
    payload: DirectCallPusherEvents[typeof event]
  ) => {
    await fetch("/api/pusher/send-event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ channel: channelName, event, payload }),
    });
  };

  return { sendDirectCallEvent };
}
