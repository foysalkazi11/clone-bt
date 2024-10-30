import notification from "@atomic/atoms/Notification.component";
import { useMeetup, usePreview } from "@av-meetup-react/contexts";
import { MeetStatusEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";

import React from "react";

const useJoinMeetup = () => {
  const { actions } = useMeetup();
  const { actions: previewActions } = usePreview();
  const { space, room, meetup } = useParams();
  const { updateUserMeetupStatus } = useMeetupContext();
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const router = useRouter();
  const { id } = useUser();
  const navigate = useNavigation();
  const [loading, setLoading] = React.useState(false);

  const handleJoinMeet = React.useCallback(async () => {
    setLoading(true);
    try {
      previewActions.exitPreview();
      await actions.joinMeetup(
        (meetup as string) || "",
        (space as string) || "",
      );
      // setJoin(true);
      updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
      handleUpdateMeetStatus({
        meetStatus: MeetStatusEnum.Started,
        participants: [id],
      });
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      notification(
        "error",
        error?.response?.data?.message || "Not able to join meeting",
      );
      const streamRoute = navigate.toSpace(
        {
          page: "meetups",
        },
        room !== "room",
      );
      router.push(streamRoute);
    }
  }, [
    previewActions,
    actions,
    meetup,
    space,
    updateUserMeetupStatus,
    handleUpdateMeetStatus,
    id,
    navigate,
    room,
    router,
  ]);

  return { loading, handleJoinMeet };
};

export default useJoinMeetup;
