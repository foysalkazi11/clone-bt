import notification from "library/notification";
import {
  useMeetup,
  useMeetupGuestSocket,
  useMeetupGuestSocketListener,
  usePreview,
} from "@av-meetup-react/contexts";
import { MeetStatusEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter, useSearchParams } from "next/navigation";

import React from "react";
import routes from "routes";
import { MeetingAccessLevel } from "@av-meetup-core/enums/meetup-access";
import {
  useDirectCallNotifications,
  useDmMeetNotifications,
} from "@av-meetup-react/hooks";

const useJoinMeetup = (meetId?: string) => {
  const { actions, service } = useMeetup();
  const { actions: previewActions } = usePreview();
  const { space, room, meetup: meetupId } = useParams();
  const { updateUserMeetupStatus, currentMeetups, meetupCalling } =
    useMeetupContext();
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const router = useRouter();
  const { id } = useUser();
  const navigate = useNavigation();
  const [loading, setLoading] = React.useState(false);
  const queryParams = useSearchParams();
  const chatId = queryParams.get("chatId");
  const email = queryParams.get("email");
  const passcode = queryParams.get("passcode");
  const meetup = meetId || meetupId || queryParams.get("meetupId");
  const isRoom = room !== "room";
  const socket = useMeetupGuestSocket();
  const { currentMeetup } = currentMeetups;
  const hasJoinedRef = React.useRef(false);

  const handleLeaveMeetup = async (leaveMeetupId?: string) => {
    try {
      await actions.leaveMeetup();
      await actions.disableCamera();
      await actions.disableMicrophone();
      currentMeetups.handleGetMeetups();
    } catch (error) {
      console.log(error);
    }
  };
  const handleEndMeetupForAll = async () => {
    try {
      await actions.exitForAll((meetup as string) || "");
      await actions.disableCamera();
      await actions.disableMicrophone();
      currentMeetups.handleGetMeetups();
    } catch (error) {
      console.log(error);
    }
  };

  const handleRedirect = React.useCallback(() => {
    console.log("handleRedirect called meetup");

    if (chatId) {
      if (meetupCalling?.calling) {
        const calling = meetupCalling?.calling;
        router.push(
          navigate.toSpace({
            space: "home",
            page: routes.library.messages,
            extension: [
              calling?.context?.chatId || chatId,
              "conversation",
              "mirror",
            ],
            queryParams: {
              meetup: calling?.meetId || "",
            },
          }),
        );
      } else {
        router.push(
          navigate.toSpace({
            space: "home",
            page: routes.library.messages,
            extension: [chatId, "conversation", routes.library.participants],
          }),
        );
      }

      //  router.push(
      //    navigate.toSpace({
      //      page: routes.library.participants,
      //      extension: [profile as string],
      //    }),
      //  );
    } else {
      if (meetupCalling?.calling) {
        const calling = meetupCalling?.calling;
        router.push(
          navigate.toSpace(
            {
              space: calling.context?.space,
              room: calling.context?.room,
              page: routes.library.meetups,
              extension: ["mirror", calling.meetId],
              queryParams: {
                chatId: calling.context?.chatId || "",
              },
            },
            !!calling.context?.room,
          ),
        );
      } else {
        router.push(navigate.toSpace({ page: routes.library.meetups }, isRoom));
      }
    }
  }, [chatId, meetupCalling?.calling, router, navigate, isRoom]);

  // handle joining meetup
  const handleJoinMeet = React.useCallback(
    async (meetupJoinId?: string) => {
      const finalMeetupId = meetupJoinId || meetup;
      setLoading(true);
      if (!finalMeetupId) {
        // return notification("error", "Meetup not found");
        throw new Error("Meetup not found");
      }
      // if (currentMeetup?.meetingAccess?.level === MeetingAccessLevel.Private) return notification("error", "Please sing in to join a private meetup");
      try {
        if (previewActions) {
          await previewActions.exitPreview();
        }
        // Only call joinMeetup if we have a valid meetupId
        if (!finalMeetupId) {
          throw new Error("Meetup ID is required to join meetup");
        }

        const response = await actions.joinMeetup(
          finalMeetupId as string,
          (space as string) || "",
        );

        const joinedMeetup = response?.meetup;
        currentMeetups?.setJoinedMeetup?.(joinedMeetup);
        // setJoin(true);
        updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
        handleUpdateMeetStatus({
          createEditMeetStream: {
            meetStatus: MeetStatusEnum.Started,
            participants: [id],
          },
          editId: finalMeetupId as string,
        });
        // service?.updateMeetup({ startTime: new Date() });
        setLoading(false);
      } catch (error: any) {
        // updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
        setLoading(false);
        notification(
          "error",
          error?.response?.data?.message || "Not able to join meeting",
        );
        throw error;

        // handleRedirect();
      }
    },
    [
      meetup,
      previewActions,
      actions,
      space,
      currentMeetups,
      updateUserMeetupStatus,
      handleUpdateMeetStatus,
      id,
    ],
  );

  const handleJoinMeetForGuest = React.useCallback(async () => {
    if (!meetup) {
      // notification("error", "Meetup not found");
      throw new Error("Meetup not found");
    }
    if (!email) {
      // notification("error", "Guest email not found");
      throw new Error("Guest email not found");
    }
    if (!currentMeetup?.session?._id) {
      // notification("error", "Meetup session timed out");
      throw new Error("Meetup session timed out");
    }
    if (!socket) {
      throw new Error("Socket not connected");
    }

    await socket.waitForConnect();
    setLoading(true);
    try {
      await socket.requestToJoinMeetup({
        meetup: (meetup as string) || "", // The unique identifier of the meetup
        email, // Guest's email address
        session: currentMeetup?.session?._id, // Session identifier
      });
      updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
      setLoading(false);
    } catch (error: any) {
      console.log(error);
      setLoading(false);
      notification(
        "error",
        error?.response?.data?.message || "Not able to join meeting",
      );
      throw error;
      // handleRedirect();
    }
  }, [
    meetup,
    email,
    currentMeetup?.session?._id,
    socket,
    updateUserMeetupStatus,
  ]);

  return {
    loading,
    handleJoinMeet,
    handleRedirect,
    handleJoinMeetForGuest,
    handleLeaveMeetup,
    handleEndMeetupForAll,
  };
};

export default useJoinMeetup;
