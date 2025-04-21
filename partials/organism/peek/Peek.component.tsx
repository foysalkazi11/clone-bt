import React from "react";
import styles from "./Peek.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faEyes } from "@fortawesome/pro-regular-svg-icons";
import {
  MeetupParticipantProvider,
  useMeetupParticipant,
  usePeek,
} from "@av-meetup-react/contexts";
import { ParticipantView } from "@av-meetup-react/components";
import MeetupUserInfoBar from "@atomic/molecules/meetupUserInfoBar/MeetupUserInfoBar.component";
import { RemoteParticipant } from "livekit-client";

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
  // rearranges the participants into an array of arrays, with two participants in each array for even indices, and one participant in each array for odd indices
  const arrangedParticipants = React.useMemo(() => {
    const participants = state.remoteParticipant || [];
    const rearrangedParticipants: RemoteParticipant[][] = [];
    for (let i = 0; i < participants.length; i++) {
      if (rearrangedParticipants.length % 2 === 0) {
        // For even indices, push two participants as an array if available
        if (i + 1 < participants.length) {
          rearrangedParticipants.push([participants[i], participants[i + 1]]);
          i++; // Skip an extra index since we grouped two participants
        } else {
          rearrangedParticipants.push([participants[i]]); // Handle odd count of participants
        }
      } else {
        // For odd indices, push a single participant as an array
        rearrangedParticipants.push([participants[i]]);
      }
    }
    return rearrangedParticipants;
  }, [state.remoteParticipant]);

  console.log({ arrangedParticipants });

  return (
    <div className={styles.pickedContainer}>
      <div className="flex items-center justify-center gap-2 mb-5">
        <IconButton icon={faEyes} variant="secondaryLight" />
        <h2 className={styles.pickedContainer__pickedTitle}>Peek</h2>
      </div>

      <ul className={styles.pickedContainer__participantsGridContainer}>
        {state.remoteParticipant &&
          arrangedParticipants.map((participants, index) => {
            const isOdd = index % 2 !== 0;
            const isEvenRow = Math.floor(index / 2) % 2 !== 0;

            return (
              <li
                key={index}
                className={`${styles.pickedContainer__participantsGridContainer__row} ${
                  styles[
                    isOdd
                      ? participants?.length === 1
                        ? "pickedContainer__participantsGridContainer__row--odd"
                        : "pickedContainer__participantsGridContainer__row--even"
                      : "pickedContainer__participantsGridContainer__row--odd"
                  ]
                }`}
              >
                {participants.map((participant, index) => (
                  <div
                    key={participant.name + "." + index}
                    className={
                      styles.pickedContainer__participantsGridContainer__item
                    }
                  >
                    <MeetupParticipantProvider participant={participant}>
                      <ParticipantViewContainer />
                    </MeetupParticipantProvider>
                  </div>
                ))}
              </li>
            );
          })}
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

        className={`${styles.pickedContainer__participantsGridContainer__videoPreview} ${state?.isSpeaking && styles["pickedContainer__participantsGridContainer__videoPreview--isSpeaking"]}`}
        noVideoOverlay={<Avatar src={userInfo?.image} size={120} />}
      />
      <MeetupUserInfoBar
        className={
          styles.pickedContainer__participantsGridContainer__userInfoBar
        }
        // userInfo={userInfo}
      />
    </>
  );
};
