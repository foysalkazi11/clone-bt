// hooks/usePusherDMMeetNotifications.ts
import { useCallback, useEffect, useMemo, useState } from "react";
import { useMeetupService } from "@av-meetup-react/contexts";
import { Channel } from "pusher-js";
import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";

type UseDMMeetNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: any) => void;
    onMeetAccepted?: (data: any) => void;
    onMeetRejected?: (data: any) => void;
    onMeetJoined?: (data: any) => void;
    onMeetOnHold?: (data: any) => void;
    onMeetResumeRequired?: (data: any) => void;
    onMessageSent?: (data: any) => void;
    onMessageReceived?: (data: any) => void;
  };
};

export function useDmMeetNotifications({
  callbacks,
}: UseDMMeetNotificationsProps) {
  const [channel, setChannel] = useState<Channel | undefined>(undefined);
  const service = useMeetupService();

  const userId = useMemo(() => {
    return service?.getUserId() ?? "";
  }, [service]);

  useEffect(() => {
    alert(userId);
    const currentChannel = service?.pusherInstance.subscribe(`user-${userId}`);
    console.log("pusherInstance ==> ", service?.pusherInstance);
    console.log("pusherInstance channels ==> ", service?.pusherInstance.channels);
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
        channel?.unbind(eventName, callback, context);
      };
    },
    [channel],
  );

  useEffect(() => {
    if (callbacks.onMeetInitiated) {
      channel?.bind(DMMeetEventEnum.Initiated, callbacks.onMeetInitiated);
    }
    if (callbacks.onMeetAccepted) {
      channel?.bind(DMMeetEventEnum.Accepted, callbacks.onMeetAccepted);
    }
    if (callbacks.onMeetRejected) {
      channel?.bind(DMMeetEventEnum.Rejected, callbacks.onMeetRejected);
    }
    if (callbacks.onMeetJoined) {
      channel?.bind(DMMeetEventEnum.Joined, callbacks.onMeetJoined);
    }
    if (callbacks.onMeetOnHold) {
      channel?.bind(DMMeetEventEnum.Hold, callbacks.onMeetOnHold);
    }
    if (callbacks.onMeetResumeRequired) {
      channel?.bind(DMMeetEventEnum.ResumeRequired, callbacks.onMeetResumeRequired);
    }
    if (callbacks.onMessageSent) {
      channel?.bind(DMMeetEventEnum.MessageSent, callbacks.onMessageSent);
    }
    if (callbacks.onMessageReceived) {
      channel?.bind(DMMeetEventEnum.MessageReceived, callbacks.onMessageReceived);
    }

    return () => {
      if (callbacks.onMeetInitiated)
        channel?.unbind(DMMeetEventEnum.Initiated, callbacks.onMeetInitiated);
      if (callbacks.onMeetAccepted)
        channel?.unbind(DMMeetEventEnum.Accepted, callbacks.onMeetAccepted);
      if (callbacks.onMeetRejected)
        channel?.unbind(DMMeetEventEnum.Rejected, callbacks.onMeetRejected);
      if (callbacks.onMeetJoined)
        channel?.unbind(DMMeetEventEnum.Joined, callbacks.onMeetJoined);
      if (callbacks.onMeetOnHold)
        channel?.unbind(DMMeetEventEnum.Hold, callbacks.onMeetOnHold);
      if (callbacks.onMeetResumeRequired)
        channel?.unbind(DMMeetEventEnum.ResumeRequired, callbacks.onMeetResumeRequired);
      if (callbacks.onMessageSent)
        channel?.unbind(DMMeetEventEnum.MessageSent, callbacks.onMessageSent);
      if (callbacks.onMessageReceived)
        channel?.unbind(DMMeetEventEnum.MessageReceived, callbacks.onMessageReceived);
    };
  }, [callbacks, channel]);

  return {
    subscribe,
  };
}
