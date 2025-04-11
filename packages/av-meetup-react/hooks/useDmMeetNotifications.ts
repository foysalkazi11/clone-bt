import { useCallback, useEffect } from "react";
import { usePusher, usePusherChannel } from "@av-meetup-react/contexts";
import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";

type UseDMMeetNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: any) => void;
    onMeetAccepted?: (data: any) => void;
    onMeetRejected?: (data: any) => void;
    onMeetJoined?: (data: any) => void;
    onMeetOnHold?: (data: any) => void;
    onMeetResumeRequired?: (data: any) => void;
  };
};

export function useDmMeetNotifications({ callbacks }: UseDMMeetNotificationsProps) {
  const { userId } = usePusher();
  const channel = usePusherChannel(`user-${userId}`);

  const subscribe = useCallback(
    (eventName: string, callback: Function) => {
      channel?.bind(eventName, callback);
      return () => {
        channel?.unbind(eventName, callback);
      };
    },
    [channel],
  );

  useEffect(() => {
    if (!channel) return;

    if (callbacks.onMeetInitiated)
      channel?.bind(`dm-meet${DMMeetEventEnum.Initiated}`, callbacks.onMeetInitiated);
        console.log("On dm-meet initiated triggered:", callbacks);
    if (callbacks.onMeetAccepted)
      channel?.bind(`dm-meet${DMMeetEventEnum.Accepted}`, callbacks.onMeetAccepted);
    if (callbacks.onMeetRejected)
      channel?.bind(`dm-meet${DMMeetEventEnum.Rejected}`, callbacks.onMeetRejected);
    if (callbacks.onMeetJoined)
      channel?.bind(`dm-meet${DMMeetEventEnum.Joined}`, callbacks.onMeetJoined);
    if (callbacks.onMeetOnHold)
      channel?.bind(`dm-meet${DMMeetEventEnum.Hold}`, callbacks.onMeetOnHold);
    if (callbacks.onMeetResumeRequired)
      channel?.bind(`dm-meet${DMMeetEventEnum.ResumeRequired}`, callbacks.onMeetResumeRequired);

    return () => {
      if (callbacks.onMeetInitiated)
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.Initiated}`,
          callbacks.onMeetInitiated,
        );
      if (callbacks.onMeetAccepted)
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.Accepted}`,
          callbacks.onMeetAccepted,
        );
      if (callbacks.onMeetRejected)
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.Rejected}`,
          callbacks.onMeetRejected,
        );
      if (callbacks.onMeetJoined)
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.Joined}`,
          callbacks.onMeetJoined,
        );
      if (callbacks.onMeetOnHold)
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.Hold}`,
          callbacks.onMeetOnHold,
        );
      if (callbacks.onMeetResumeRequired)
        channel?.unbind(`dm-meet${DMMeetEventEnum.ResumeRequired}`, callbacks.onMeetResumeRequired);
    };
  }, [callbacks, channel]);

  return {
    subscribe,
  };
}
