"use client";
import React, { use, useState } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import Participants from "./partials/participants/Participants.component";
import AddParticipant from "./partials/addParticipants/AddParticipant.component";
import ParticipantList from "@atomic/pages/participants/partials/ParticipantList.component";
import useDebounce from "hooks/useDebounce";
import styles from "./page.module.scss";

export type ParticipantPanel = "participants" | "addParticipants";

const ParticipantsPage = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE);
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
      case "addParticipants":
        return <AddParticipant chatId={chatId} changePanel={changePanel} />;

      default:
        return <Participants chatId={chatId} changePanel={changePanel} />;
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
