import { useCallback, useEffect } from "react";
import {
  useMeetup,
  useMeetupService,
  usePusher,
  usePusherChannel,
} from "@av-meetup-react/contexts";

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
  };
};

export function useDmMeetNotifications({
  callbacks,
}: UseuseDmMeetNotificationsProps) {
  const { userId, instance } = usePusher();
  const service = useMeetupService();
  const { actions } = useMeetup();
  const channel = usePusherChannel(`user-${userId}`);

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
    if (callbacks.onMeetResumeRequired)
      channel?.bind(DMMeetEventEnum.RESUMED, callbacks.onMeetResumeRequired);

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
      if (callbacks.onMeetOnHold)
        channel?.unbind(DMMeetEventEnum.JOIN_SOON, callbacks.onMeetJoinSoon);
      if (callbacks.onMeetOnHold)
        channel?.unbind(DMMeetEventEnum.ON_HOLD, callbacks.onMeetOnHold);
      if (callbacks.onMeetResumeRequired)
        channel?.unbind(
          DMMeetEventEnum.RESUMED,
          callbacks.onMeetResumeRequired,
        );
    };
  }, [callbacks, channel]);

  const accept = useCallback(
    async (data: AcceptDMMeetArgs) => {
      if (!service) throw new Error("Service not available");
      const acceptdirect = await service.acceptDmMeet(data);

      const meetupInfo = await service?.getMeetup(data?.meetupId);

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

  const join = useCallback(
    async (data: AcceptDMMeetArgs) => {
      if (!service) throw new Error("Service not available");

      try {
        const meetupInfo = await service.getMeetup(data.meetupId);

        if (!meetupInfo?.id || !meetupInfo?.spaceId) {
          throw new Error("Invalid meetup info received");
        }

        await actions.joinMeetup(meetupInfo.id, meetupInfo.spaceId);
      } catch (error) {
        console.error("Error joining call:", error);
      }
    },
    [service, actions],
  );

  const resume = useCallback(
    (data: ResumeDMMeetArgs) => {
      return service?.resumeDMMeet(data);
    },
    [service],
  );
  const hold = useCallback(
    (data: HoldDMMeetArgs) => {
      return service?.holdDMMeet(data);
    },
    [service],
  );
  const reject = useCallback(
    (data: Omit<RejectDMMeetArgs, "initiatorId">) => {
      if (!service) return;

      const initiatorId = userId as string; // or wherever you are storing the current user's ID

      return service.rejectDMMeet({ ...data, initiatorId });
    },
    [service, userId],
  );
  const hang = useCallback(
    (data: Omit<HangupDMMeetArgs, "initiatorId">) => {
      if (!service) return;

      const initiatorId = userId as string; // or wherever you are storing the current user's ID

      return service.hangUpDMMeet({ ...data, initiatorId });
    },
    [service, userId],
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
    resume,
    join,
  };
}
