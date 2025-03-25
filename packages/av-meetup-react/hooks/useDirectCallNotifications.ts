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
  const { userId } = usePusher();
  const channel = usePusherChannel(`user-${userId}`);

  const subscribe = useCallback(
    (eventName: string, callback: Function, context?: any) => {
      channel?.bind(eventName, callback, context);
      return () => {
        channel?.unbind(eventName, callback, context);
      };
    },
    [channel],
  );

  useEffect(() => {
    // Bind events using MeetupService static methods
    if (callbacks.onMeetInitiated) {
      console.log("callbacks ==> ", callbacks);
      channel?.bind(DirectCallEventEnum.Initiated, callbacks.onMeetInitiated);
    }
    if (callbacks.onMeetAccepted) {
      console.log("callbacks ==> ", callbacks);
      channel?.bind(DirectCallEventEnum.Accepted, callbacks.onMeetAccepted);
    }
    if (callbacks.onMeetRejected) {
      channel?.bind(DirectCallEventEnum.Rejected, callbacks.onMeetRejected);
    }
    if (callbacks.onMeetJoined) {
      channel?.bind(DirectCallEventEnum.Joined, callbacks.onMeetJoined);
    }
    if (callbacks.onMeetOnHold) {
      channel?.bind(DirectCallEventEnum.Hold, callbacks.onMeetOnHold);
    }
    if (callbacks.onMeetResumeRequired) {
      channel?.bind(
        DirectCallEventEnum.ResumeRequired,
        callbacks.onMeetResumeRequired,
      );
    }

    return () => {
      if (callbacks.onMeetInitiated)
        channel?.unbind(
          DirectCallEventEnum.Initiated,
          callbacks.onMeetInitiated,
        );
      if (callbacks.onMeetAccepted)
        channel?.unbind(DirectCallEventEnum.Accepted, callbacks.onMeetAccepted);
      if (callbacks.onMeetRejected)
        channel?.unbind(DirectCallEventEnum.Rejected, callbacks.onMeetRejected);
      if (callbacks.onMeetJoined)
        channel?.unbind(DirectCallEventEnum.Joined, callbacks.onMeetJoined);
      if (callbacks.onMeetOnHold)
        channel?.unbind(DirectCallEventEnum.Hold, callbacks.onMeetOnHold);
      if (callbacks.onMeetResumeRequired)
        channel?.unbind(
          DirectCallEventEnum.ResumeRequired,
          callbacks.onMeetResumeRequired,
        );
    };
  }, [callbacks, channel]);

  return {
    subscribe,
  };
}
