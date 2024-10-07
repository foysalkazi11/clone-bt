import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./MeetHome.module.scss";
import notification from "@atomic/atoms/Notification.component";
import {
  MeetupParticipantProvider,
  ParticipantView,
  ScreenShareView,
  useMeetup,
} from "@bigtopa/meetup-react";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { MeetStatusEnum } from "@type/graphql";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import { useUser } from "context/Auth.context";

const MeetHome = () => {
  const [join, setJoin] = useState(false);
  const { state, actions } = useMeetup();
  const { space, room, meetup } = useParams();
  const navigate = useNavigation();
  const router = useRouter();
  const { id } = useUser();

  const handleUpdateMeetStatus = useUpdateMeetStatus();

  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;

  console.log({
    localParticipant: state.localParticipant,
    remoteParticipant: state.remoteParticipant,
  });

  const streamRoute = navigate.toSpace(
    {
      page: "meetups",
    },
    isRoom,
  );

  const handleJoinMeet = React.useCallback(async () => {
    try {
      await actions.joinMeetup(
        (meetup as string) || "",
        (space as string) || "",
      );
      setJoin(true);
      handleUpdateMeetStatus({
        meetStatus: MeetStatusEnum.Started,
        participants: [id],
      });
    } catch (error: any) {
      notification(
        "error",
        error?.response?.data?.message || "Not able to join meeting",
      );
      router.push(streamRoute);
    }
  }, [actions, meetup, router, streamRoute, space, handleUpdateMeetStatus, id]);

  const handleLeave = async () => {
    try {
      await actions.leaveMeetup();
      console.log("Meeting left successfully");
    } catch (error) {
      console.error("Error leaving meeting:", error);
    }
  };

  useEffect(() => {
    handleJoinMeet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Determine if it's a single participant view
  const isSingleParticipant = state.remoteParticipant.length === 0;

  if (!join) {
    return (
      <div className={styles.meetupContainer}>
        <Spinner variant="primary" size={50} />
      </div>
    );
  }

  return (
    <div
      className={`${styles.meetupParticipantContainer} ${
        isSingleParticipant ? styles.singleParticipant : ""
      }`}
    >
      {state.localParticipant && (
        <MeetupParticipantProvider participant={state.localParticipant}>
          <ParticipantView
            containerClassName={`${styles.meetupParticipantContainer__participantContainer}`}
            className={styles.meetupParticipantContainer__participant}
            noVideoOverlay={
              <img
                src="/placeholder/user_placeholder.webp"
                className={styles.meetupParticipantContainer__userPlaceholder}
                alt="img"
              />
            }
          />

          <ScreenShareView
            className={styles.meetupParticipantContainer__participant}
          />
        </MeetupParticipantProvider>
      )}

      {state.remoteParticipant &&
        state.remoteParticipant.map((participant, index) => (
          <MeetupParticipantProvider key={index} participant={participant}>
            <ParticipantView
              containerClassName={
                styles.meetupParticipantContainer__participantContainer
              }
              className={styles.meetupParticipantContainer__participant}
              noVideoOverlay={
                <img
                  src="/placeholder/user_placeholder.webp"
                  className={styles.meetupParticipantContainer__userPlaceholder}
                  alt="img"
                />
              }
            />

            <ScreenShareView
              className={styles.meetupParticipantContainer__participant}
            />
          </MeetupParticipantProvider>
        ))}
    </div>
  );
};

export default MeetHome;
