import { useEffect } from "react";
import { MeetupService } from "@av-meetup-core/services";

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
  useEffect(() => {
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
        MeetupService.subscribeToPusherEvent(channelName, event, handler);
      }
    });

    return () => {
      events.forEach((event) => {
        const handler = callbacks[event];
        if (handler) {
          MeetupService.unsubscribeFromPusherEvent(channelName, event, handler);
        }
      });
      MeetupService.unsubscribeFromChannel(channelName);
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
