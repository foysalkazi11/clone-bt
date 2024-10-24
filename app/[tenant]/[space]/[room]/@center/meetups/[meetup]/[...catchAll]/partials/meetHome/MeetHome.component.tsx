import React, { useEffect } from "react";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./MeetHome.module.scss";
import {
  MeetupParticipantProvider,
  useMeetup,
  useMeetupParticipant,
} from "@av-meetup-react/contexts";
import { ParticipantView, ScreenShareView } from "@av-meetup-react/components";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMicrophoneSlash } from "@fortawesome/pro-solid-svg-icons";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useMeetupContext } from "context/Meetup.context";
import useJoinMeetup from "../hooks/useJoinMeetup";

const MeetHome = () => {
  const { state } = useMeetup();
  const gridRef = React.useRef<HTMLDivElement>(null);
  const { userMeetupStatus } = useMeetupContext();
  const { handleJoinMeet, loading } = useJoinMeetup();

  // console.log({
  //   localParticipant: state.localParticipant,
  //   remoteParticipant: state.remoteParticipant,
  // });

  const totalParticipants = React.useMemo(
    () =>
      state?.remoteParticipant?.length
        ? state?.remoteParticipant?.length + 1
        : 1,
    [state?.remoteParticipant?.length],
  );
  console.log({ totalParticipants });

  useEffect(() => {
    if (!userMeetupStatus?.isJoined) {
      handleJoinMeet();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Determine if it's a single participant view
  // const isSingleParticipant = state.remoteParticipant.length === 0;

  if (!userMeetupStatus?.isJoined) {
    return (
      <div className={styles.meetupContainer}>
        <Spinner variant="primary" size={50} />
      </div>
    );
  }

  return (
    <Layout>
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
    </Layout>
  );
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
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
