import { useMeetup } from "@av-meetup-react/contexts";
import notification from "library/notification";
import { useState } from "react";

export const useAcceptOrDenyJoinRequest = () => {
  const { service } = useMeetup();
  const [acceptLoading, acceptSetLoading] = useState(false);
  const [rejectLoading, rejectSetLoading] = useState(false);

  const handleAcceptOrRejectGuestJoinRequest = async (
    uuid: string,
    guestEmail: string,
    sessionId: string,
    meetupId: string,
    acceptJoinRequest: boolean = true,
  ) => {
    if (!uuid || !sessionId) return notification("error", "No session found");
    if (!meetupId) return notification("error", "No Meetup found");
    if (!guestEmail) return notification("error", "Guest email not found");
    acceptJoinRequest ? acceptSetLoading(true) : rejectSetLoading(true);

    try {
      if (acceptJoinRequest) {
        await service?.acceptGuestJoinRequest({
          uuid,
          session: sessionId,
          meetup: meetupId,
          email: guestEmail,
        });
      } else {
        await service?.denyGuestJoinRequest({
          uuid,
          session: sessionId,
          meetup: meetupId,
          email: guestEmail,
        });
      }
      acceptJoinRequest ? acceptSetLoading(false) : rejectSetLoading(false);
    } catch (error) {
      notification(
        "error",
        `Failed to ${acceptJoinRequest ? "accept" : "reject"} guest join request`,
      );
      acceptJoinRequest ? acceptSetLoading(false) : rejectSetLoading(false);
    }
  };

  return { handleAcceptOrRejectGuestJoinRequest, acceptLoading, rejectLoading };
};
