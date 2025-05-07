import { useMeetup } from "@av-meetup-react/contexts";
import notification from "library/notification";
import { useState } from "react";

export const useAcceptOrDenyJoinRequest = () => {
  const { service } = useMeetup();
  const [acceptLoading, acceptSetLoading] = useState(false);
  const [rejectLoading, rejectSetLoading] = useState(false);

  const handleAcceptOrRejectGuestJoinRequest = async (
    meetupId: string,
    spaceId: string,
    acceptJoinRequest: boolean
  ) => {
    if (!meetupId) return notification("error", "No Meetup found");
    if (!spaceId) return notification("error", "Incorrect Space Id");
  console.log("Meetup Id and Space ID ----> ", meetupId, spaceId);
    try {
      if (acceptJoinRequest) {
        await service?.acceptJoinRequest({
          id: meetupId,
          spaceId: spaceId,
        });
      } else {
        await service?.denyJoinRequest({
          id: meetupId,
          spaceId: spaceId,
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
