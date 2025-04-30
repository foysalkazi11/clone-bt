import { useCallback, useEffect } from "react";
import { useMeetupService, usePusher } from "@av-meetup-react/contexts";

import { DMMeetEventEnum } from "@av-meetup-core/enums/dm-Meet-event";
import { InitiateDMMeetArgs } from "@av-meetup-core/schemas/mutations/initate-dm-meet.graphql";
import { ResumeDMMeetArgs } from "@av-meetup-core/schemas/mutations/resume-dm-meet.graphql";
import { RejectDMMeetArgs } from "@av-meetup-core/schemas/mutations/reject-dm-meet.graphql";
import { HoldDMMeetArgs } from "@av-meetup-core/schemas/mutations/hold-dm-meet.graphql";
import { JoinDMMeetArgs } from "@av-meetup-core/schemas/mutations/join-dm-meet.graphql";
import { EndDMMeetArgs } from "@av-meetup-core/schemas/mutations/end-dm-meet.graphql";
import { DMMeetJoinSoonArgs } from "@av-meetup-core/schemas/mutations/join-soon-dm-meet.graphql";
import { HangupDMMeetArgs } from "@av-meetup-core/schemas/mutations/hangup-dm-meet.graphql";
import { AcceptDMMeetArgs } from "@av-meetup-core/schemas/mutations/accept-dm-meet.graphql";

type UseuseDmMeetNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: InitiateDMMeetArgs) => void;
    onMeetAccepted?: (data: AcceptDMMeetArgs) => void;
    onMeetRejected?: (data: RejectDMMeetArgs) => void;
    onMeetJoinSoon?: (data: DMMeetJoinSoonArgs) => void;
    onMeetEnded?: (data: EndDMMeetArgs) => void;
    onMeetHang?: (data: HangupDMMeetArgs) => void;
    onMeetJoined?: (data: JoinDMMeetArgs) => void;
    onMeetOnHold?: (data: HoldDMMeetArgs) => void;
    onMeetResumeRequired?: (data: ResumeDMMeetArgs) => void;
    onMeetNotAnswered?: (data: {
      callId: string;
      receiverId: string;
      callerId: string;
      reason: string;
    }) => void;
  };
};

export function useDmMeetNotifications({
  callbacks,
}: UseuseDmMeetNotificationsProps) {
  const { channel } = usePusher();
  const service = useMeetupService();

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
    if (callbacks.onMeetInitiated)
      channel?.bind(DMMeetEventEnum.INITIATED, callbacks.onMeetInitiated);
    if (callbacks.onMeetAccepted)
      channel?.bind(DMMeetEventEnum.ACCEPTED, callbacks.onMeetAccepted);
    if (callbacks.onMeetRejected)
      channel?.bind(DMMeetEventEnum.REJECTED, callbacks.onMeetRejected);
    if (callbacks.onMeetHang)
      channel?.bind(DMMeetEventEnum.HANG, callbacks.onMeetHang);
    if (callbacks.onMeetEnded)
      channel?.bind(DMMeetEventEnum.ENDED, callbacks.onMeetEnded);
    if (callbacks.onMeetJoined)
      channel?.bind(DMMeetEventEnum.JOINED, callbacks.onMeetJoined);
    if (callbacks.onMeetJoinSoon)
      channel?.bind(DMMeetEventEnum.JOIN_SOON, callbacks.onMeetJoinSoon);
    if (callbacks.onMeetOnHold)
      channel?.bind(DMMeetEventEnum.ON_HOLD, callbacks.onMeetOnHold);
    if (callbacks.onMeetResumeRequired) {
      console.log("Binding RESUMED event");
      channel?.bind(DMMeetEventEnum.RESUMED, callbacks.onMeetResumeRequired);
    }

    if (callbacks.onMeetNotAnswered) {
      console.log("Binding NOT_ANSWERED event");
      channel?.bind(DMMeetEventEnum.NOT_ANSWERED, callbacks.onMeetNotAnswered);
    }

    return () => {
      if (callbacks.onMeetInitiated)
        channel?.unbind(DMMeetEventEnum.INITIATED, callbacks.onMeetInitiated);
      if (callbacks.onMeetAccepted)
        channel?.unbind(DMMeetEventEnum.ACCEPTED, callbacks.onMeetAccepted);
      if (callbacks.onMeetRejected)
        channel?.unbind(DMMeetEventEnum.REJECTED, callbacks.onMeetRejected);
      if (callbacks.onMeetHang)
        channel?.unbind(DMMeetEventEnum.HANG, callbacks.onMeetHang);
      if (callbacks.onMeetJoined)
        channel?.unbind(DMMeetEventEnum.JOINED, callbacks.onMeetJoined);
      if (callbacks.onMeetEnded)
        channel?.unbind(DMMeetEventEnum.ENDED, callbacks.onMeetEnded);
      if (callbacks.onMeetJoinSoon)
        channel?.unbind(DMMeetEventEnum.JOIN_SOON, callbacks.onMeetJoinSoon);
      if (callbacks.onMeetOnHold)
        channel?.unbind(DMMeetEventEnum.ON_HOLD, callbacks.onMeetOnHold);
      if (callbacks.onMeetNotAnswered) {
        console.log("Unbinding NOT_ANSWERED event");
        channel?.unbind(
          DMMeetEventEnum.NOT_ANSWERED,
          callbacks.onMeetNotAnswered,
        );
      }
      if (callbacks.onMeetResumeRequired) {
        console.log("Unbinding RESUMED event");
        channel?.unbind(
          DMMeetEventEnum.RESUMED,
          callbacks.onMeetResumeRequired,
        );
      }
    };
  }, [callbacks, channel]);

  const accept = useCallback(
    async (data: AcceptDMMeetArgs) => {
      if (!service) throw new Error("Service not available");
      console.log("accept() input data:", data);
      const acceptDMMeet = await service.acceptDmMeet(data);
      return acceptDMMeet;
    },
    [service],
  );

  // const join = useCallback(
  //   async (data: JoinDMMeetArgs) => {
  //     if (!service) throw new Error("Service not available");
  //     return service?.joinDMMeet(data);
  //   },
  //   [service],
  // );

  const hold = useCallback(
    (data: HoldDMMeetArgs) => {
      return service?.holdDMMeet(data);
    },
    [service],
  );
  const reject = useCallback(
    (data: RejectDMMeetArgs) => {
      if (!service) return;
      return service.rejectDMMeet(data);
    },
    [service],
  );
  const hang = useCallback(
    (data: HangupDMMeetArgs) => {
      if (!service) return;
      return service.hangUpDMMeet(data);
    },
    [service],
  );
  const joinSoon = useCallback(
    (data: DMMeetJoinSoonArgs) => {
      return service?.joinSoonDMMeet(data);
    },
    [service],
  );
  const end = useCallback(
    (data: EndDMMeetArgs) => {
      return service?.endDMMeet(data);
    },
    [service],
  );

  return {
    subscribe,
    hang,
    accept,
    reject,
    hold,
    end,
    joinSoon,
  };
}
