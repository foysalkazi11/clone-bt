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

  const userId = useMemo(() => service?.getUserId() ?? "", [service]);

  useEffect(() => {
    if (!userId) return;

    const currentChannel = service?.pusherInstance.subscribe(`user-${userId}`);
    console.log(`Subscribed to private-user-${userId}`);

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
    [channel],
  );

  useEffect(() => {
    if (!channel) return;

    // Binding specific events and logging them
    if (callbacks.onMeetInitiated) {
      console.log(
        "Binding to event: dm-meet" + DMMeetEventEnum.Initiated,
        callbacks.onMeetInitiated,
      );
      channel?.bind(
        `dm-meet${DMMeetEventEnum.Initiated}`,
        callbacks.onMeetInitiated,
      );
    }
    if (callbacks.onMeetAccepted) {
      console.log("Binding to event: dm-meet" + DMMeetEventEnum.Accepted);
      channel?.bind(
        `dm-meet${DMMeetEventEnum.Accepted}`,
        callbacks.onMeetAccepted,
      );
    }
    if (callbacks.onMeetRejected) {
      console.log("Binding to event: dm-meet" + DMMeetEventEnum.Rejected);
      channel?.bind(
        `dm-meet${DMMeetEventEnum.Rejected}`,
        callbacks.onMeetRejected,
      );
    }
    if (callbacks.onMeetJoined) {
      console.log("Binding to event: dm-meet" + DMMeetEventEnum.Joined);
      channel?.bind(`dm-meet${DMMeetEventEnum.Joined}`, callbacks.onMeetJoined);
    }
    if (callbacks.onMeetOnHold) {
      console.log("Binding to event: dm-meet" + DMMeetEventEnum.Hold);
      channel?.bind(`dm-meet${DMMeetEventEnum.Hold}`, callbacks.onMeetOnHold);
    }
    if (callbacks.onMeetResumeRequired) {
      console.log("Binding to event: dm-meet" + DMMeetEventEnum.ResumeRequired);
      channel?.bind(
        `dm-meet${DMMeetEventEnum.ResumeRequired}`,
        callbacks.onMeetResumeRequired,
      );
    }
    if (callbacks.onMessageSent) {
      console.log("Binding to event: dm-meet" + DMMeetEventEnum.MessageSent);
      channel?.bind(
        `dm-meet${DMMeetEventEnum.MessageSent}`,
        callbacks.onMessageSent,
      );
    }
    if (callbacks.onMessageReceived) {
      console.log(
        "Binding to event: dm-meet" + DMMeetEventEnum.MessageReceived,
      );
      channel?.bind(
        `dm-meet${DMMeetEventEnum.MessageReceived}`,
        callbacks.onMessageReceived,
      );
    }

    // Cleanup unbinding on component unmount or callback changes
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
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.ResumeRequired}`,
          callbacks.onMeetResumeRequired,
        );
      if (callbacks.onMessageSent)
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.MessageSent}`,
          callbacks.onMessageSent,
        );
      if (callbacks.onMessageReceived)
        channel?.unbind(
          `dm-meet${DMMeetEventEnum.MessageReceived}`,
          callbacks.onMessageReceived,
        );
    };
  }, [callbacks, channel]);
  const triggerEvent = (eventName: string, data: any) => {
    if (!channel) {
      console.error("Channel not available");
      return;
    }
    const triggered = channel.trigger(`client-user.${userId}`, data);
    console.log(
      "Event Triggered:",
      triggered,
      "Event Name:",
      eventName,
      "Data:",
      data,
    );
  };

  return { subscribe, triggerEvent };
}
//final
