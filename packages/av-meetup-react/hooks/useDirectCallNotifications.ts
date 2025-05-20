import { useCallback, useEffect } from "react";
import { useMeetupService, usePusher } from "@av-meetup-react/contexts";
import { DirectCallEventEnum } from "@av-meetup-core/enums/direct-call-event";
import { InitiateDirectCallArgs } from "@av-meetup-core/schemas/mutations/initate-direct-call.graphql";
import { AcceptDirectCallArgs } from "@av-meetup-core/schemas/mutations/accept-direct-call.graphql";
import { RejectDirectCallArgs } from "@av-meetup-core/schemas/mutations/reject-direct-call.graphql";
import { HoldDirectCallArgs } from "@av-meetup-core/schemas/mutations/hold-direct-call.graphql";
import {
  EndDirectCallArgs,
  HangupDirectCallArgs,
} from "@av-meetup-core/schemas/mutations/end-direct-call.graphql";
import { JoinSoonArgs } from "@av-meetup-core/schemas/mutations/join-soon.graphql";
import { AVParticipant } from "@av-meetup-core/types";
import { useMeetup } from "@av-meetup-react/contexts";
import { useSubject } from "@av-meetup-react/hooks/useSubject";
import { useObservable } from "@av-meetup-react/hooks/useObservable";
import { NavigateToVideoDirectCallVariables } from "@av-meetup-core/schemas";
type UseDirectCallNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: {
      callId: string;
      caller: AVParticipant;
      receiver: AVParticipant;
    }) => void;
    onMeetAccepted?: (data: {
      callId: string;
      receiverId: string;
      callerId: string;
    }) => void;
    onCallNavigateToVideo?: (data: {
      callId: string;
      receiverId: string;
      callerId: string;
    }) => void;
    onMeetRejected?: (data: {
      callId: string;
      receiverId: string;
      reason: string;
    }) => void;
    onMeetJoinSoon?: (data: { callId: string; delayMinutes: number }) => void;
    onMeetEnded?: (data: { callId: string }) => void;
    onMeetJoined?: (data: any) => void;
    onMeetOnHold?: (data: HoldDirectCallArgs) => void;
    onMeetResumeRequired?: (data: any) => void;
    onMeetNotAnswered?: (data: {
      callId: string;
      receiverId: string;
      callerId: string;
      reason: string;
    }) => void;
    onMeetHangup?: (data: HangupDirectCallArgs) => void;
  };
};

export function useDirectCallNotifications({
  callbacks,
}: UseDirectCallNotificationsProps) {
  const { userId, instance, channel } = usePusher();
  const service = useMeetupService();
  const { actions, state } = useMeetup();

  const sendMessage = useCallback(
    (message: string) => {
      const event_name = DirectCallEventEnum.Message;
      const channelName = `user-${userId}`;

      // Create a structured message object
      const data = {
        senderId: userId, // Include sender info
        message, // Actual message content
        timestamp: new Date().toISOString(), // Add timestamp for logging
      };

      if (instance) {
        instance.send_event(event_name, data, channelName);
        console.log(`Message sent to ${channelName}:`, data);
      } else {
        console.error("Pusher instance is not initialized.");
      }
    },
    [instance, userId],
  );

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
    if (channel) {
      const events = ["resume-joined", "notAnswered", "intitated"];
      events.forEach((event) => {
        channel.bind(event, (data: any) => console.log(`🔔 ${event}:`, data));
      });
    }
  }, [channel]);

  useEffect(() => {
    if (callbacks.onMeetInitiated)
      channel?.bind(DirectCallEventEnum.Initiated, callbacks.onMeetInitiated);
    if (callbacks.onCallNavigateToVideo)
      channel?.bind(
        DirectCallEventEnum.CallNavigateToVideo,
        callbacks.onCallNavigateToVideo,
      );
    console.log("On CallNavigateToVideo triggered:", callbacks);
    if (callbacks.onMeetAccepted)
      channel?.bind(DirectCallEventEnum.Accepted, callbacks.onMeetAccepted);
    if (callbacks.onMeetRejected)
      channel?.bind(DirectCallEventEnum.Rejected, callbacks.onMeetRejected);
    if (callbacks.onMeetEnded)
      channel?.bind(DirectCallEventEnum.Ended, callbacks.onMeetEnded);
    if (callbacks.onMeetJoined)
      channel?.bind(DirectCallEventEnum.Joined, callbacks.onMeetJoined);
    if (callbacks.onMeetJoinSoon)
      channel?.bind(DirectCallEventEnum.JoinSoon, callbacks.onMeetJoinSoon);
    if (callbacks.onMeetOnHold)
      channel?.bind(DirectCallEventEnum.OnHold, callbacks.onMeetOnHold);
    if (callbacks.onCallNavigateToVideo)
      channel?.bind(
        DirectCallEventEnum.CallNavigateToVideo,
        callbacks.onCallNavigateToVideo,
      );
    if (callbacks.onMeetResumeRequired)
      channel?.bind(DirectCallEventEnum.Resumed, (data: any) => {
        console.log("🔄 onMeetResumeRequired event received -- :", data);
        callbacks.onMeetResumeRequired?.(data);
      });
    if (callbacks.onMeetNotAnswered)
      channel?.bind(DirectCallEventEnum.NotAnswered, (data: any) => {
        console.log("📵 onMeetNotAnswered event received  -- :", data);
        callbacks.onMeetNotAnswered?.(data);
      });
    if (callbacks.onMeetHangup)
      channel?.bind(DirectCallEventEnum.Hangup, callbacks.onMeetHangup);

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
      if (callbacks.onMeetEnded)
        channel?.unbind(DirectCallEventEnum.Ended, callbacks.onMeetEnded);
      if (callbacks.onMeetOnHold)
        channel?.unbind(DirectCallEventEnum.OnHold, callbacks.onMeetOnHold);
      if (callbacks.onMeetResumeRequired)
        channel?.unbind(
          DirectCallEventEnum.Resumed,
          callbacks.onMeetResumeRequired,
        );
      if (callbacks.onMeetNotAnswered)
        channel?.unbind(
          DirectCallEventEnum.NotAnswered,
          callbacks.onMeetNotAnswered,
        );
      if (callbacks.onMeetHangup)
        channel?.unbind(DirectCallEventEnum.Hangup, callbacks.onMeetHangup);
    };
  }, [callbacks, channel]);

  const initiate = useCallback(
    async (data: InitiateDirectCallArgs) => {
      try {
        return await service?.initiateDirectCall(data);
        // console.log("initiatedDirect", initiatedDirect,data);

        // const meetupInfo = await service?.getMeetup(data?.callId);

        // console.log("initiatedDirectinitiatedDirect", meetupInfo);

        // await actions.joinMeetup(
        //   meetupInfo?.id as string,
        //   meetupInfo?.spaceId as string,
        //   {
        //     audio: true, // or false depending on user preference
        //   }
        // );

        // console.log("initiatedDirect", initiatedDirect);
      } catch (error) {
        console.error("Error in initiate:", error);
        throw error;
      }
    },
    [service],
  );

  // const accept = useCallback(
  //   (data: AcceptDirectCallArgs) => {
  //     return service?.acceptDirectCall(data);
  //   },
  //   [service],
  // );
  const accept = useCallback(
    async (data: AcceptDirectCallArgs) => {
      if (!service) throw new Error("Service not available");
      const acceptdirect = await service.acceptDirectCall(data);

      const meetupInfo = await service?.getMeetup(data?.callId);

      // handleJoinMeet(meetupInfo.id as string,
      //   meetupInfo.spaceId as string,
      //   );
      await actions.joinMeetup(
        meetupInfo.id as string,
        meetupInfo.spaceId as string,
        {
          audio: true, // or false, depending on user choice
        },
      );

      return acceptdirect;
    },
    [service, actions],
  );

  const joincall = useCallback(
    async (data: AcceptDirectCallArgs) => {
      if (!service) throw new Error("Service not available");

      try {
        const meetupInfo = await service.getMeetup(data.callId);

        if (!meetupInfo?.id || !meetupInfo?.spaceId) {
          throw new Error("Invalid meetup info received");
        }

        await actions.joinMeetup(meetupInfo.id, meetupInfo.spaceId, {
          audio: true,
        });
      } catch (error) {
        console.error("Error joining call:", error);
      }
    },
    [service, actions],
  );

  const reject = useCallback(
    (data: RejectDirectCallArgs) => {
      return service?.rejectDirectCall(data);
    },
    [service],
  );

  const CallNavigateToVideo = useCallback(
    (data: NavigateToVideoDirectCallVariables) => {
      return service?.navigateToVideoDirectCall(data);
    },
    [service],
  );

  const hold = useCallback(
    (data: HoldDirectCallArgs) => {
      console.log("Hold called with:", data);
      return service?.onMeetOnHold(data);
    },
    [service],
  );

  const end = useCallback(
    (data: EndDirectCallArgs) => {
      return service?.endDirectCall(data);
    },
    [service],
  );

  const hangup = useCallback(
    (data: HangupDirectCallArgs) => {
      return service?.hangupDirectCall(data);
    },
    [service],
  );

  const joinSoon = useCallback(
    (data: JoinSoonArgs) => {
      return service?.joinSoon(data);
    },
    [service],
  );

  useObservable(state?.dataChannel?.on("meetup-actions"), (event) => {
    console.log("meetup-actions", event);
  });

  return {
    subscribe,
    sendMessage,
    initiate,
    accept,
    reject,
    hold,
    CallNavigateToVideo,
    end,
    joinSoon,
    joincall,
    hangup,
  };
}
