"use client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCommentLines,
  faEar,
  faEllipsisVertical,
  faMagnifyingGlass,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "./page.module.scss";
import TippyTooltip from "library/tippy";
import createNumArray from "utils/arrar/createNumArray";
import { useMeetup } from "@av-meetup-react/contexts";
import { RemoteParticipant } from "livekit-client";
import ParticipantList from "@atomic/pages/participants/partials/ParticipantList.component";
import Participants from "./partials/participants/Participants.component";
import AddParticipant from "./partials/addParticipants/AddParticipant.component";

const numberArr = createNumArray(10);
export type ParticipantPanel = "participants" | "addParticipants";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const chatId = searchParams?.["chatId"];
  const { state } = useMeetup();
  const [activeParticipantPanel, setActiveParticipantPanel] =
    React.useState<ParticipantPanel>("participants");

  const changePanel = React.useCallback((panel: ParticipantPanel) => {
    setActiveParticipantPanel(panel);
    // setCurrentMeetupId(meetupId);
  }, []);

  const handleShowPanel = () => {
    switch (activeParticipantPanel) {
      case "participants":
        return <Participants chatId={chatId} changePanel={changePanel} />;
        break;
      case "participants":
        return <AddParticipant chatId={chatId} changePanel={changePanel} />;
        break;

      default:
        return <Participants chatId={chatId} changePanel={changePanel} />;
        break;
    }
  };

  return <React.Fragment>{handleShowPanel()}</React.Fragment>;
};

type ParticipantProps = {
  participant: RemoteParticipant;
};

const Participant = ({ participant }: ParticipantProps) => {
  const userInfo = participant?.metadata
    ? JSON.parse((participant?.metadata as string) || "")
    : {};
  console.log({ participant });

  return (
    <div className={styles.singleParticipantContainer}>
      <div className={styles.singleParticipantContainer__leftSide}>
        <Avatar src={userInfo?.image} size={38} />
        <p className={styles.singleParticipantContainer__participantName}>
          {participant?.name || userInfo?.name}
        </p>
      </div>
      <div className={styles.singleParticipantContainer__rightSide}>
        <TippyTooltip content="Whisper">
          <IconButton icon={faEar} size={32} iconSize={18} />
        </TippyTooltip>
        <IconButton icon={faCommentLines} size={32} iconSize={18} />
        <IconButton icon={faEllipsisVertical} size={32} iconSize={18} />
      </div>
    </div>
  );
};

export default ParticipantsPage;
