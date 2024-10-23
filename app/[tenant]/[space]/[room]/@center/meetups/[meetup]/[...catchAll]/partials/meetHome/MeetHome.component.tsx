import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./MeetHome.module.scss";
import notification from "@atomic/atoms/Notification.component";
import {
  MeetupParticipantProvider,
  useMeetup,
  useMeetupParticipant,
} from "@av-meetup-react/contexts";
import { ParticipantView, ScreenShareView } from "@av-meetup-react/components";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { MeetStatusEnum } from "@type/graphql";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import { useUser } from "context/Auth.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMicrophone } from "@fortawesome/pro-light-svg-icons";
import { faMicrophoneSlash } from "@fortawesome/pro-solid-svg-icons";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useGridLayout } from "hooks/interface/meet/useGridLayout";
import { useMeetupContext } from "context/Meetup.context";
import useJoinMeetup from "../hooks/useJoinMeetup";
import { GridContainer } from "@av-meetup-layouts/containers";

const MeetHome = () => {
  const [join, setJoin] = useState(false);
  const { state, actions } = useMeetup();
  const { space, room, meetup } = useParams();
  const navigate = useNavigation();
  const router = useRouter();
  const { id } = useUser();
  const gridRef = React.useRef<HTMLDivElement>(null);
  const { ref, rows, columns } = useGridLayout(gridRef);
  const { updateUserMeetupStatus, userMeetupStatus } = useMeetupContext();

  const handleUpdateMeetStatus = useUpdateMeetStatus();

  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const { handleJoinMeet, loading } = useJoinMeetup();

  // console.log({
  //   localParticipant: state.localParticipant,
  //   remoteParticipant: state.remoteParticipant,
  // });

  const streamRoute = navigate.toSpace(
    {
      page: "meetups",
    },
    isRoom,
  );

  // const handleJoinMeet = React.useCallback(async () => {
  //   try {
  //     await actions.joinMeetup(
  //       (meetup as string) || "",
  //       (space as string) || "",
  //     );
  //     // setJoin(true);
  //     updateUserMeetupStatus({ isJoined: true, isPreviewed: true });
  //     handleUpdateMeetStatus({
  //       meetStatus: MeetStatusEnum.Started,
  //       participants: [id],
  //     });
  //   } catch (error: any) {
  //     notification(
  //       "error",
  //       error?.response?.data?.message || "Not able to join meeting",
  //     );
  //     router.push(streamRoute);
  //   }
  // }, [actions, meetup, router, streamRoute, space, handleUpdateMeetStatus, id]);

  const handleLeave = async () => {
    try {
      await actions.leaveMeetup();
      console.log("Meeting left successfully");
    } catch (error) {
      console.error("Error leaving meeting:", error);
    }
  };

  useEffect(() => {
    if (!userMeetupStatus?.isJoined) {
      handleJoinMeet();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Determine if it's a single participant view
  const isSingleParticipant = state.remoteParticipant.length === 0;

  if (!userMeetupStatus?.isJoined) {
    return (
      <div className={styles.meetupContainer}>
        <Spinner variant="primary" size={50} />
      </div>
    );
  }

  // console.log({ rows, columns });
  //${isSingleParticipant ? styles.singleParticipant : ""}

  // const totalParticipants = React.useMemo(
  //   () =>
  //     state?.remoteParticipant?.length
  //       ? state?.remoteParticipant?.length + 1
  //       : 1,
  //   [],
  // );
  // const itemDimension = React.useMemo(() => {
  //   let dimension = {
  //     maxWidth: "calc(100% - 1rem)",
  //     maxHeight: "calc(100% - 2rem)",
  //   };
  //   console.log(itemDimension);

  //   switch (totalParticipants) {
  //     case 1:
  //       dimension = { ...dimension };
  //       break;
  //     case 2:
  //       dimension = { ...dimension, maxWidth: "calc(50% - 1rem)" };
  //       break;
  //     case 3:
  //       dimension = {
  //         maxHeight: "calc(50% - 2rem)",
  //         maxWidth: "calc(50% - 1rem)",
  //       };
  //       break;
  //     case 4:
  //       dimension = {
  //         maxHeight: "calc(50% - 2rem)",
  //         maxWidth: "calc(50% - 1rem)",
  //       };
  //       break;

  //     default:
  //       dimension = {
  //         maxHeight: "calc(50% - 2rem)",
  //         maxWidth: "calc(50% - 1rem)",
  //       };
  //       break;
  //   }
  //   return dimension;
  // }, [totalParticipants]);
  return (
    <div
      className={`${styles.meetupParticipantContainer}`}
      // ref={ref}
    >
      {state.localParticipant && (
        <MeetupParticipantProvider participant={state.localParticipant}>
          <ParticipantViewContainer />
        </MeetupParticipantProvider>
      )}

      {state.remoteParticipant &&
        state.remoteParticipant.map((participant, index) => (
          <MeetupParticipantProvider
            key={participant?.name + "." + index}
            participant={participant}
          >
            <ParticipantViewContainer />
          </MeetupParticipantProvider>
        ))}
    </div>
  );
};

type ParticipantViewContainerProps = {
  containerStyle?: React.CSSProperties;
};

const ParticipantViewContainer = ({
  containerStyle = {},
}: ParticipantViewContainerProps) => {
  const { state } = useMeetupParticipant();
  const userInfo = state.participant?.metadata
    ? JSON.parse((state.participant?.metadata as string) || "")
    : {};

  return (
    <>
      <ParticipantView
        containerClassName={`${styles.meetupParticipantContainer__participantContainer} ${state?.isSpeaking ? styles["meetupParticipantContainer__participantContainer--isSpeaking"] : ""}`}
        containerStyle={containerStyle}
        className={styles.meetupParticipantContainer__participant}
        noVideoOverlay={
          <div className={styles.meetupParticipantContainer__userPlaceholder}>
            <Avatar src={userInfo?.image} size={150} />
          </div>
        }
      >
        <UserInfoBar />
      </ParticipantView>
      {state?.isScreenShared && (
        <ScreenShareView
          className={styles.meetupParticipantContainer__participant}
        />
      )}
    </>
  );
};

const UserInfoBar = () => {
  const { state } = useMeetupParticipant();
  // const userInfo = JSON.parse((state.participant?.metadata as string) || "");
  // console.log({ userInfo });

  return (
    <div className={`${styles.meetupParticipantContainer__infoBar}`}>
      <div
        className={`${styles.meetupParticipantContainer__infoBar__userName}`}
      >
        {state.isAudioMuted && <Icon icon={faMicrophoneSlash} />}
        <span>{state.participant?.name || state?.title}</span>
      </div>
    </div>
  );
};

export default MeetHome;
