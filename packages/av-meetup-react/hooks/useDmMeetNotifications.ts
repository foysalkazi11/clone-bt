
import { useCallback, useEffect } from "react";
import {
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

type UseDirectCallNotificationsProps = {
  callbacks: {
    onMeetInitiated?: (data: 
      InitiateDMMeetArgs
    ) => void;
    
    onMeetRejected?: (data: RejectDMMeetArgs) => void;
    onMeetJoinSoon?: (data: DMMeetJoinSoonArgs) => void;
    onMeetEnded?: (data:EndDMMeetArgs) => void;
    onMeetJoined?: (data: JoinDMMeetArgs) => void;
    onMeetOnHold?: (data: HoldDMMeetArgs) => void;
    onMeetResumeRequired?: (data: ResumeDMMeetArgs) => void;
  };
};

export function useDirectCallNotifications({
  callbacks,
}: UseDirectCallNotificationsProps) {
  const { userId, instance } = usePusher();
  const service = useMeetupService();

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
      channel?.bind( DMMeetEventEnum.INITIATED, callbacks.onMeetInitiated);
    console.log("On meet initiated triggered:", callbacks);
    // if (callbacks.onMeetAccepted)
    //   channel?.bind( DMMeetEventEnum.JOINED, callbacks.onMeetAccepted);
     if (callbacks.onMeetRejected)
      channel?.bind( DMMeetEventEnum.REJECTED, callbacks.onMeetRejected);
    if (callbacks.onMeetEnded)
      channel?.bind( DMMeetEventEnum.ENDED, callbacks.onMeetEnded);
    if (callbacks.onMeetJoined)
      channel?.bind( DMMeetEventEnum.JOINED, callbacks.onMeetJoined);
     if (callbacks.onMeetJoinSoon)
      channel?.bind( DMMeetEventEnum.JOIN_SOON, callbacks.onMeetJoinSoon);
    if (callbacks.onMeetOnHold)
      channel?.bind( DMMeetEventEnum.ON_HOLD, callbacks.onMeetOnHold);
    if (callbacks.onMeetResumeRequired)
      channel?.bind(
         DMMeetEventEnum.RESUMED,
        callbacks.onMeetResumeRequired,
      );

    return () => {
      if (callbacks.onMeetInitiated)
        channel?.unbind(
           DMMeetEventEnum.INITIATED,
          callbacks.onMeetInitiated,
        );
      // if (callbacks.onMeetAccepted)
      //   channel?.unbind( DMMeetEventEnum.Accepted, callbacks.onMeetAccepted);
      if (callbacks.onMeetRejected)
        channel?.unbind( DMMeetEventEnum.REJECTED, callbacks.onMeetRejected);
      if (callbacks.onMeetJoined)
        channel?.unbind( DMMeetEventEnum.JOINED, callbacks.onMeetJoined);
      if (callbacks.onMeetEnded)
        channel?.unbind( DMMeetEventEnum.ENDED, callbacks.onMeetEnded);
      if (callbacks.onMeetOnHold)
        channel?.unbind( DMMeetEventEnum.JOIN_SOON, callbacks.onMeetJoinSoon);
       if (callbacks.onMeetOnHold)
        channel?.unbind( DMMeetEventEnum.ON_HOLD, callbacks.onMeetOnHold);
     if (callbacks.onMeetResumeRequired)
        channel?.unbind(
           DMMeetEventEnum.RESUMED,
          callbacks.onMeetResumeRequired,
        );
    };
  }, [callbacks, channel]);

const initiate = useCallback(
  (data: InitiateDMMeetArgs) => {
    return service?.initiateDMMeet(data);
  },
  [service],
);
const join = useCallback(
  (data: JoinDMMeetArgs) => {
    return service?.joinDMMeet(data);
  },
  [service],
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
  (data: RejectDMMeetArgs) => {
    return service?.rejectDMMeet(data);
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
  initiate,

  reject,
  hold,
  end,
  joinSoon,
  resume,
  join,
};

}
