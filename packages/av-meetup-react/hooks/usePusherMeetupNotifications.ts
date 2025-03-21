// hooks/usePusherDMMeetNotifications.ts
import { useEffect } from "react";
import { MeetupService } from "@av-meetup-core/services";

type UseDMMeetNotificationsProps = {
  channelName: string;
  callbacks: {
    onMeetInitiated?: (data: any) => void;
    onMeetAccepted?: (data: any) => void;
    onMeetRejected?: (data: any) => void;
    onMeetJoined?: (data: any) => void;
    onMeetOnHold?: (data: any) => void;
    onMeetResumeRequired?: (data: any) => void;
  };
};

export function usePusherDMMeetNotifications({
  channelName,
  callbacks,
}: UseDMMeetNotificationsProps) {
  useEffect(() => {
    // Bind events using MeetupService static methods
    if (callbacks.onMeetInitiated)
      MeetupService.subscribeToPusherEvent(channelName, "call.initiated", callbacks.onMeetInitiated);
    if (callbacks.onMeetAccepted)
      MeetupService.subscribeToPusherEvent(channelName, "call.accepted", callbacks.onMeetAccepted);
    if (callbacks.onMeetRejected)
      MeetupService.subscribeToPusherEvent(channelName, "call.rejected", callbacks.onMeetRejected);
    if (callbacks.onMeetJoined)
      MeetupService.subscribeToPusherEvent(channelName, "call.joined", callbacks.onMeetJoined);
    if (callbacks.onMeetOnHold)
      MeetupService.subscribeToPusherEvent(channelName, "call.on_hold", callbacks.onMeetOnHold);
    if (callbacks.onMeetResumeRequired)
      MeetupService.subscribeToPusherEvent(channelName, "call.resume_required", callbacks.onMeetResumeRequired);

    return () => {
      if (callbacks.onMeetInitiated)
        MeetupService.unsubscribeFromPusherEvent(channelName, "call.initiated", callbacks.onMeetInitiated);
      if (callbacks.onMeetAccepted)
        MeetupService.unsubscribeFromPusherEvent(channelName, "call.accepted", callbacks.onMeetAccepted);
      if (callbacks.onMeetRejected)
        MeetupService.unsubscribeFromPusherEvent(channelName, "call.rejected", callbacks.onMeetRejected);
      if (callbacks.onMeetJoined)
        MeetupService.unsubscribeFromPusherEvent(channelName, "call.joined", callbacks.onMeetJoined);
      if (callbacks.onMeetOnHold)
        MeetupService.unsubscribeFromPusherEvent(channelName, "call.on_hold", callbacks.onMeetOnHold);
      if (callbacks.onMeetResumeRequired)
        MeetupService.unsubscribeFromPusherEvent(channelName, "call.resume_required", callbacks.onMeetResumeRequired);
    };
  }, [channelName, callbacks]);
}
