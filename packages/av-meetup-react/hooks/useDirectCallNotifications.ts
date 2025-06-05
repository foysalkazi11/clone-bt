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
import { useObservable } from "@av-meetup-react/hooks/useObservable";
import { NavigateToVideoDirectCallVariables } from "@av-meetup-core/schemas";
type UseDirectCallNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: {
      callId: string;
      caller: AVParticipant;
      receiver: AVParticipant;
    }) => void;
    onMeetAccepted?: (data: AcceptDirectCallArgs) => void;
    onCallNavigateToVideo?: (data: NavigateToVideoDirectCallVariables) => void;
    onMeetRejected?: (data: RejectDirectCallArgs) => void;
    onMeetJoinSoon?: (data: JoinSoonArgs) => void;
    onMeetEnded?: (data: EndDirectCallArgs) => void;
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
  const {
    onMeetInitiated,
    onMeetAccepted,
    onMeetEnded,
    onMeetHangup,
    onMeetJoinSoon,
    onMeetJoined,
    onMeetRejected,
    onMeetResumeRequired,
    onMeetOnHold,
    onMeetNotAnswered,
    onCallNavigateToVideo,
  } = callbacks;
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
    if (typeof onCallNavigateToVideo === "function") {
      return subscribe(
        DirectCallEventEnum.CallNavigateToVideo,
        onCallNavigateToVideo,
      );
    }
  }, [onCallNavigateToVideo, subscribe]);

  useEffect(() => {
    if (typeof onMeetInitiated === "function") {
      return subscribe(DirectCallEventEnum.Initiated, onMeetInitiated);
    }
  }, [onMeetInitiated, subscribe]);

  useEffect(() => {
    if (typeof onMeetAccepted === "function") {
      return subscribe(DirectCallEventEnum.Accepted, onMeetAccepted);
    }
  }, [onMeetAccepted, subscribe]);

  useEffect(() => {
    if (typeof onMeetJoined === "function") {
      return subscribe(DirectCallEventEnum.Joined, onMeetJoined);
    }
  }, [onMeetJoined, subscribe]);

  useEffect(() => {
    if (typeof onMeetNotAnswered === "function") {
      return subscribe(DirectCallEventEnum.NotAnswered, onMeetNotAnswered);
    }
  }, [onMeetNotAnswered, subscribe]);

  useEffect(() => {
    if (typeof onMeetOnHold === "function") {
      return subscribe(DirectCallEventEnum.OnHold, onMeetOnHold);
    }
  }, [onMeetOnHold, subscribe]);

  useEffect(() => {
    if (typeof onMeetResumeRequired === "function") {
      return subscribe(DirectCallEventEnum.Resumed, onMeetResumeRequired);
    }
  }, [onMeetResumeRequired, subscribe]);

  useEffect(() => {
    if (typeof onMeetRejected === "function") {
      return subscribe(DirectCallEventEnum.Rejected, onMeetRejected);
    }
  }, [onMeetRejected, subscribe]);

  useEffect(() => {
    if (typeof onMeetHangup === "function") {
      return subscribe(DirectCallEventEnum.Hangup, onMeetHangup);
    }
  }, [onMeetHangup, subscribe]);

  useEffect(() => {
    if (typeof onMeetJoinSoon === "function") {
      return subscribe(DirectCallEventEnum.JoinSoon, onMeetJoinSoon);
    }
  }, [onMeetJoinSoon, subscribe]);

  useEffect(() => {
    if (typeof onMeetEnded === "function") {
      return subscribe(DirectCallEventEnum.Ended, onMeetEnded);
    }
  }, [onMeetEnded, subscribe]);

  const initiate = useCallback(
    async (data: InitiateDirectCallArgs) => {
      try {
        return await service?.initiateDirectCall(data);
      } catch (error) {
        console.error("Error in initiate:", error);
        throw error;
      }
    },
    [service],
  );

  const accept = useCallback(
    async (data: AcceptDirectCallArgs) => {
      if (!service) throw new Error("Service not available");
      return await service.acceptDirectCall(data);
    },
    [service],
  );

  const joinCall = useCallback(async (data: AcceptDirectCallArgs) => {
    console.log("joinCall() input data:", data);
  }, []);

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
    joinCall,
    hangup,
  };
}
