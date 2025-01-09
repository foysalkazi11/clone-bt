import notification from "library/notification";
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
  const { actions, service } = useMeetup();
  const { actions: previewActions } = usePreview();
  const { space, room, meetup } = useParams();
  const { updateUserMeetupStatus } = useMeetupContext();
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const router = useRouter();
  const { id } = useUser();
  const navigate = useNavigation();
  const [loading, setLoading] = React.useState(false);
  const queryParams = useSearchParams();
  const chatId = queryParams.get("chatId");
  const isRoom = room !== "room";

  const handleRedirect = React.useCallback(() => {
    if (chatId) {
      router.push(
        navigate.toSpace({
          space: "home",
          page: routes.library.messages,
          extension: [chatId, "conversation", routes.library.participants],
        }),
      );
      //  router.push(
      //    navigate.toSpace({
      //      page: routes.library.participants,
      //      extension: [profile as string],
      //    }),
      //  );
    } else {
      router.push(navigate.toSpace({ page: routes.library.meetups }, isRoom));
    }
  }, [chatId, router, navigate, isRoom]);

  const handleJoinMeet = React.useCallback(async () => {
    setLoading(true);
    try {
      await previewActions.exitPreview();
      await actions.joinMeetup(
        (meetup as string) || "",
        (space as string) || "",
      );
      // setJoin(true);
      updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
      handleUpdateMeetStatus({
        createEditMeetStream: {
          meetStatus: MeetStatusEnum.Started,
          participants: [id],
        },
        editId: meetup as string,
      });
      // service?.updateMeetup({ startTime: new Date() });
      setLoading(false);
    } catch (error: any) {
      updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
      setLoading(false);
      notification(
        "error",
        error?.response?.data?.message || "Not able to join meeting",
      );
      // handleRedirect();
    }
  }, [
    previewActions,
    actions,
    meetup,
    space,
    updateUserMeetupStatus,
    handleUpdateMeetStatus,
    id,
    // service,
    //handleRedirect,
  ]);

  return { loading, handleJoinMeet, handleRedirect };
};

export default useJoinMeetup;
