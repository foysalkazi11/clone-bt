// hooks/usePusherDirectCallNotifications.ts
import { useCallback, useEffect } from "react";
import { usePusher, usePusherChannel } from "@av-meetup-react/contexts";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";

type UseDirectCallNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: any) => void;
    onMeetAccepted?: (data: any) => void;
    onMeetRejected?: (data: any) => void;
    onMeetJoined?: (data: any) => void;
    onMeetOnHold?: (data: any) => void;
    onMeetResumeRequired?: (data: any) => void;
  };
};

export function useDirectCallNotifications({
  callbacks,
}: UseDirectCallNotificationsProps) {
  const { userId, instance } = usePusher();
  const Channel = usePusherChannel(`user-${userId}`);

  const subscribe = useCallback(
    (eventName: string, callback: Function, context?: any) => {
      Channel?.bind(eventName, callback, context);
      return () => {
        Channel?.unbind(eventName, callback, context);
      };
    },
    [Channel],
  );
  const event_name = DirectCallEventEnum.Message;
  const data = "Triggered Message";
  const channel = `user=${userId}`;
  instance?.send_event(event_name, data, channel);
  useEffect(() => {
    // Bind events using MeetupService static methods
    if (callbacks.onMeetInitiated) {
      console.log("callbacks ==> ", callbacks);
      Channel?.bind(DirectCallEventEnum.Initiated, callbacks.onMeetInitiated);
    }
    if (callbacks.onMeetAccepted) {
      console.log("callbacks ==> ", callbacks);
      Channel?.bind(DirectCallEventEnum.Accepted, callbacks.onMeetAccepted);
    }
    if (callbacks.onMeetRejected) {
      Channel?.bind(DirectCallEventEnum.Rejected, callbacks.onMeetRejected);
    }
    if (callbacks.onMeetJoined) {
      Channel?.bind(DirectCallEventEnum.Joined, callbacks.onMeetJoined);
    }
    if (callbacks.onMeetOnHold) {
      Channel?.bind(DirectCallEventEnum.Hold, callbacks.onMeetOnHold);
    }
    if (callbacks.onMeetResumeRequired) {
      Channel?.bind(
        DirectCallEventEnum.ResumeRequired,
        callbacks.onMeetResumeRequired,
      );
    }

    return () => {
      if (callbacks.onMeetInitiated)
        Channel?.unbind(
          DirectCallEventEnum.Initiated,
          callbacks.onMeetInitiated,
        );
      if (callbacks.onMeetAccepted)
        Channel?.unbind(DirectCallEventEnum.Accepted, callbacks.onMeetAccepted);
      if (callbacks.onMeetRejected)
        Channel?.unbind(DirectCallEventEnum.Rejected, callbacks.onMeetRejected);
      if (callbacks.onMeetJoined)
        Channel?.unbind(DirectCallEventEnum.Joined, callbacks.onMeetJoined);
      if (callbacks.onMeetOnHold)
        Channel?.unbind(DirectCallEventEnum.Hold, callbacks.onMeetOnHold);
      if (callbacks.onMeetResumeRequired)
        Channel?.unbind(
          DirectCallEventEnum.ResumeRequired,
          callbacks.onMeetResumeRequired,
        );
    };
  }, [callbacks, Channel]);

  return {
    subscribe,
  };
}
