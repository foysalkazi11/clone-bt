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

export function useDmMeetNotifications({ callbacks }: UseDMMeetNotificationsProps) {
  const [channel, setChannel] = useState<Channel | undefined>(undefined);
  const service = useMeetupService();

  const userId = useMemo(() => service?.getUserId() ?? "", [service]);

  useEffect(() => {
    if (!userId) return;
    
    const currentChannel = service?.pusherInstance.subscribe(`user-${userId}`);
    setChannel(currentChannel);

    return () => {
      currentChannel?.unsubscribe();
    };
  }, [service, userId]);

  const subscribe = useCallback(
    (eventName: string, callback: Function) => {
      channel?.bind(`dm-meet.${eventName}`, callback);
      return () => channel?.unbind(`dm-meet.${eventName}`, callback);
    },
    [channel]
  );

  useEffect(() => {
    if (!channel) return;

    Object.entries(callbacks).forEach(([eventKey, callback]) => {
      if (callback) {
        const eventName = DMMeetEventEnum[eventKey as keyof typeof DMMeetEventEnum];
        if (eventName) {
          channel.bind(`dm-meet.${eventName}`, callback);
        }
      }
    });

    return () => {
      Object.entries(callbacks).forEach(([eventKey, callback]) => {
        if (callback) {
          const eventName = DMMeetEventEnum[eventKey as keyof typeof DMMeetEventEnum];
          if (eventName) {
            channel.unbind(`dm-meet.${eventName}`, callback);
          }
        }
      });
    };
  }, [callbacks, channel]);

  return { subscribe };
}
