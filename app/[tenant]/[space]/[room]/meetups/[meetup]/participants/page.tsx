"use client";
import React from "react";
import Participants from "./partials/participants/Participants.component";
import AddParticipant from "./partials/addParticipants/AddParticipant.component";

export type ParticipantPanel = "participants" | "addParticipants";

const ParticipantsPage = ({ params, searchParams }: PageProps) => {
  const chatId = searchParams?.["chatId"];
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
      case "addParticipants":
        return <AddParticipant chatId={chatId} changePanel={changePanel} />;
        break;

      default:
        return <Participants chatId={chatId} changePanel={changePanel} />;
        break;
    }
  };

  return <React.Fragment>{handleShowPanel()}</React.Fragment>;
};

export default ParticipantsPage;
