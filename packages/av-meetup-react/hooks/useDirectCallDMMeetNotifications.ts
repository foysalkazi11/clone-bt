// hooks/usePusherDMMeetNotifications.ts
import { useCallback, useEffect, useMemo, useState } from "react";
import { useMeetupService } from "@av-meetup-react/contexts";
import { Channel } from "pusher-js";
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
  const [channel, setChannel] = useState<Channel | undefined>(undefined);
  const service = useMeetupService();

  const userId = useMemo(() => {
    return service?.getUserId() ?? "";
  }, [service]);

  useEffect(() => {
    alert(userId);
    const currentChannel = service?.pusherInstance.subscribe(`user-${userId}`);
    console.log("pusherInstance ==> ", service?.pusherInstance);
    console.log(
      "pusherInstance channels ==> ",
      service?.pusherInstance.channels,
    );
    console.log("currentChannel ==> ", currentChannel);
    setChannel(currentChannel);
    return () => {
      currentChannel?.unsubscribe();
    };
  }, [service, userId]);

  const subscribe = useCallback(
    (eventName: string, callback: Function, context?: any) => {
      channel?.bind(eventName, callback, context);
      return () => {
        channel?.unbind(`direct-call${eventName}`, callback, context);
      };
    },
    [channel],
  );

  useEffect(() => {
    // Bind events using MeetupService static methods
    if (callbacks.onMeetInitiated) {
      console.log("callbacks ==> ", callbacks);
      channel?.bind(`direct-call${DirectCallEventEnum.Initiated}`, callbacks.onMeetInitiated);
    }
    if (callbacks.onMeetAccepted) {
      channel?.bind(`direct-call${DirectCallEventEnum.Accepted}`, callbacks.onMeetAccepted);
    }
    if (callbacks.onMeetRejected) {
      channel?.bind(`direct-call${DirectCallEventEnum.Rejected}`, callbacks.onMeetRejected);
    }
    if (callbacks.onMeetJoined) {
      channel?.bind(`direct-call${DirectCallEventEnum.Joined}`, callbacks.onMeetJoined);
    }
    if (callbacks.onMeetOnHold) {
      channel?.bind(`direct-call${DirectCallEventEnum.Hold}`, callbacks.onMeetOnHold);
    }
    if (callbacks.onMeetResumeRequired) {
      channel?.bind(
        `direct-call${DirectCallEventEnum.ResumeRequired}`,
        callbacks.onMeetResumeRequired,
      );
    }

    return () => {


      
      if (callbacks.onMeetInitiated)
        channel?.unbind("call.initiated", callbacks.onMeetInitiated);
      if (callbacks.onMeetAccepted)
        channel?.unbind("call.accepted", callbacks.onMeetAccepted);
      if (callbacks.onMeetRejected)
        channel?.unbind("call.rejected", callbacks.onMeetRejected);
      if (callbacks.onMeetJoined)
        channel?.unbind("call.joined", callbacks.onMeetJoined);
      if (callbacks.onMeetOnHold)
        channel?.unbind("call.on_hold", callbacks.onMeetOnHold);
      if (callbacks.onMeetResumeRequired)
        channel?.unbind("call.resume_required", callbacks.onMeetResumeRequired);
    };
  }, [callbacks, channel]);

  return {
    subscribe,
  };
}
