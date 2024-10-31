import notification from "@atomic/atoms/Notification.component";
import { useMeetup, usePreview } from "@av-meetup-react/contexts";
import { MeetStatusEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter, useSearchParams } from "next/navigation";

import React from "react";
import routes from "routes";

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
  const queryParams = useSearchParams();
  const profile = queryParams.get("profile");

  const handleRedirect = React.useCallback(() => {
    if (profile) {
      router.push(
        navigate.toSpace({
          page: routes.library.participants,
          extension: [profile as string],
        }),
      );
    } else {
      router.push(navigate.toSpace({ page: routes.library.meetups }));
    }
  }, [profile, router, navigate]);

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
      handleRedirect();
    }
  }, [
    previewActions,
    actions,
    meetup,
    space,
    updateUserMeetupStatus,
    handleUpdateMeetStatus,
    id,
    handleRedirect,
  ]);

  return { loading, handleJoinMeet, handleRedirect };
};

export default useJoinMeetup;
