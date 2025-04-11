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

const useJoinMeetup = () => {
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
  const meetup = meetupId || queryParams.get("meetupId");
  const isRoom = room !== "room";
  const socket = useMeetupGuestSocket();
  const { currentMeetup } = currentMeetups;
  const hasJoinedRef = React.useRef(false);

  // // Listener for join request acceptance
  // useMeetupGuestSocketListener("join-request-accepted", async (data) => {
  //   console.log("Join request accepted:", data);
  //   if (hasJoinedRef.current) return; // Skip if already joined
  //   if (!meetup) return notification("error", "Meetup not found");
  //   if (!passcode) return notification("error", "passcode not found");
  //   try {
  //     hasJoinedRef.current = true; // Mark as joined before the async operation
  //     await actions.joinMeetupAsGuest({
  //       email: data.email,
  //       id: (meetup as string) || "",
  //       passcode,
  //     });
  //     updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
  //   } catch (error) {
  //     hasJoinedRef.current = false; // Reset if join fails
  //   }
  // });

  // // Listener for join request denial
  // useMeetupGuestSocketListener("join-request-denied", (data) => {
  //   try {
  //     console.log("Join request denied:", data);
  //     notification("error", "Join request denied");
  //     handleRedirect();
  //   } catch (error) {
  //     console.log(error);
  //   }
  // });
  // const handleMeetInitiated = (data: any) => {
  //   alert(`Meeting Initiated: ${JSON.stringify(data)}`);
  //   console.log("Events received from Direct Call dm meet Notification", data);
  // };

  // useDirectCallNotifications({
  //   callbacks: {
  //     onMeetInitiated: handleMeetInitiated,
  //   },
  // });
  //     useDmMeetNotifications({
  //     callbacks: {
  //        onMeetInitiated: (data) => console.log("Meet Initiated with ID:", data.id),

  //     },
  //   });
  // const { triggerEvent } = useDmMeetNotifications({
  //     callbacks: {
  //       onMeetInitiated: (data) => console.log("Meet Initiated:", data),
  //     },
  //   });
  const handleRedirect = React.useCallback(() => {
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
  const handleJoinMeet = React.useCallback(async () => {
    setLoading(true);
    if (!meetup) return notification("error", "Meetup not found");
    // if (currentMeetup?.meetingAccess?.level === MeetingAccessLevel.Private) return notification("error", "Please sing in to join a private meetup");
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
      // updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
      setLoading(false);
      notification(
        "error",
        error?.response?.data?.message || "Not able to join meeting",
      );
      handleRedirect();
    }
  }, [
    meetup,
    previewActions,
    actions,
    space,
    updateUserMeetupStatus,
    handleUpdateMeetStatus,
    id,
    handleRedirect,
  ]);

  const handleJoinMeetForGuest = React.useCallback(async () => {
    // console.log(
    //   "handleJoinMeetForGuest",
    //   meetup,
    //   email,
    //   currentMeetup?.session?._id,
    // );

    if (!meetup) return notification("error", "Meetup not found");
    if (!email) return notification("error", "Guest email not found");
    if (!currentMeetup?.session?._id)
      return notification("error", "Meetup session timed out");
    setLoading(true);
    try {
      // console.log("calling requestToJoinMeetup");

      await socket.requestToJoinMeetup({
        meetup: (meetup as string) || "", // The unique identifier of the meetup
        email, // Guest's email address
        session: currentMeetup?.session?._id, // Session identifier
      });

      setLoading(false);
    } catch (error: any) {
      console.log(error);
      setLoading(false);
      notification(
        "error",
        error?.response?.data?.message || "Not able to join meeting",
      );
      // handleRedirect();
    }
  }, [meetup, email, currentMeetup?.session?._id, socket]);

  return { loading, handleJoinMeet, handleRedirect, handleJoinMeetForGuest };
};

export default useJoinMeetup;
