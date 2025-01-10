"use client";
import React, { useState } from "react";
import Participants from "./partials/participants/Participants.component";
import AddParticipant from "./partials/addParticipants/AddParticipant.component";
import ParticipantList from "@atomic/pages/participants/partials/ParticipantList.component";
import useDebounce from "hooks/useDebounce";
import styles from "./page.module.scss";

export type ParticipantPanel = "participants" | "addParticipants";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const chatId = searchParams?.["chatId"];
  const meetupViewStatus = searchParams?.["viewStatus"];
  const [activeParticipantPanel, setActiveParticipantPanel] =
    React.useState<ParticipantPanel>("participants");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const changePanel = React.useCallback((panel: ParticipantPanel) => {
    setActiveParticipantPanel(panel);
    // setCurrentMeetupId(meetupId);
  }, []);

  const handleShowPanel = () => {
    switch (activeParticipantPanel) {
      case "participants":
        return <Participants chatId={chatId} changePanel={changePanel} />;
        break;
      case "addParticipants":
        return <AddParticipant chatId={chatId} changePanel={changePanel} />;
        break;

      default:
        return <Participants chatId={chatId} changePanel={changePanel} />;
        break;
    }
  };
  if (meetupViewStatus === "past") {
    return (
      <div className={styles.wrapper}>
        <ParticipantList searchTerm={debouncedSearchTerm} />
      </div>
    );
  }

  return <React.Fragment>{handleShowPanel()}</React.Fragment>;
};

export default ParticipantsPage;
