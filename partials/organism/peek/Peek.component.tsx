import React from "react";
import styles from "./Peek.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faEyes } from "@fortawesome/pro-regular-svg-icons";
import {
  MeetupParticipantProvider,
  useMeetupParticipant,
  usePeek,
} from "@av-meetup-react/contexts";
import { ParticipantView } from "@av-meetup-react/components";
import MeetupUserInfoBar from "@atomic/molecules/meetupUserInfoBar/MeetupUserInfoBar.component";

const Peek = ({ meetupId }: { meetupId: string }) => {
  const { state, actions } = usePeek();

  const handleJoinPeek = async () => {
    try {
      if (!meetupId) return;
      await actions.joinPeek(meetupId);
    } catch (error) {
      console.error("Failed to join peek:", error);
    }
  };

  React.useEffect(() => {
    if (meetupId) {
      handleJoinPeek();
    }
    return () => {
      actions.exitPeek();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.pickedContainer}>
      <div className="d-flex ai-center jc-center gap-10 mb-20">
        <IconButton icon={faEyes} color="primary" variant="secondary" />
        <h2 className={styles.pickedContainer__pickedTitle}>Peek</h2>
      </div>

      <ul className={styles.pickedContainer__participantsContainer}>
        {state.remoteParticipant &&
          state.remoteParticipant.map((participant, index) => (
            <li
              key={participant?.name + "." + index}
              className={styles.pickedContainer__participantsContainer__item}
            >
              <MeetupParticipantProvider participant={participant}>
                <ParticipantViewContainer />
              </MeetupParticipantProvider>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default Peek;

const ParticipantViewContainer = () => {
  const { state } = useMeetupParticipant();
  const userInfo = state.participant?.metadata
    ? JSON.parse((state.participant?.metadata as string) || "")
    : {};

  return (
    <>
      <ParticipantView
        // containerClassName={`${styles.meetupGridContainer__participantContainer} ${state?.isSpeaking && styles["meetupGridContainer__participantContainer--isSpeaking"]} `}

        className={styles.pickedContainer__participantsContainer__videoPreview}
        noVideoOverlay={<Avatar src={userInfo?.image} size={120} />}
      />
      <MeetupUserInfoBar
        className={styles.pickedContainer__participantsContainer__userInfoBar}
      />
    </>
  );
};
