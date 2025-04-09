import { useCallback, useEffect } from "react";
import { usePusher, usePusherChannel } from "@av-meetup-react/contexts";
import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";
interface MeetEventData {
  meetupId: string;
  initiatorId: string;
  receiverId: string;
}
type UseDMMeetNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: MeetEventData) => void;
    onMeetAccepted?: (data: MeetEventData) => void;
    onMeetRejected?: (data: MeetEventData) => void;
    onMeetJoined?: (data: MeetEventData) => void;
    onMeetOnHold?: (data: MeetEventData) => void;
    onMeetResumeRequired?: (data: MeetEventData) => void;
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
      channel?.bind(DMMeetEventEnum.Initiated, callbacks.onMeetInitiated);
        console.log("On   initiated triggered:", callbacks);
    if (callbacks.onMeetAccepted)
      channel?.bind(DMMeetEventEnum.Accepted, callbacks.onMeetAccepted);
    if (callbacks.onMeetRejected)
      channel?.bind(DMMeetEventEnum.Rejected, callbacks.onMeetRejected);
    if (callbacks.onMeetJoined)
      channel?.bind(DMMeetEventEnum.Joined, callbacks.onMeetJoined);
    if (callbacks.onMeetOnHold)
      channel?.bind(DMMeetEventEnum.Hold, callbacks.onMeetOnHold);
    if (callbacks.onMeetResumeRequired)
      channel?.bind(DMMeetEventEnum.ResumeRequired, callbacks.onMeetResumeRequired);

    return () => {
      if (callbacks.onMeetInitiated)
        channel?.unbind(
        DMMeetEventEnum.Initiated,
          callbacks.onMeetInitiated,
        );
      if (callbacks.onMeetAccepted)
        channel?.unbind(
          DMMeetEventEnum.Accepted,
          callbacks.onMeetAccepted,
        );
      if (callbacks.onMeetRejected)
        channel?.unbind(
          DMMeetEventEnum.Rejected,
          callbacks.onMeetRejected,
        );
      if (callbacks.onMeetJoined)
        channel?.unbind(
          DMMeetEventEnum.Joined,
          callbacks.onMeetJoined,
        );
      if (callbacks.onMeetOnHold)
        channel?.unbind(
          DMMeetEventEnum.Hold,
          callbacks.onMeetOnHold,
        );
      if (callbacks.onMeetResumeRequired)
        channel?.unbind(DMMeetEventEnum.ResumeRequired, callbacks.onMeetResumeRequired);
    };
  }, [callbacks, channel]);

  return {
    subscribe,
  };
}
