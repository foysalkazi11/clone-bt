"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import Meetups from "./partials/meetups/Meetups.component";
import React, { useMemo } from "react";
import MeetupMirror from "./partials/meetupMirror/MeetupMirror.component";
import ScheduleMeetup from "./partials/scheduleMeetup/ScheduleMeetup.component";
import CreateMeetupNow from "./partials/createMeetupNow/CreateMeetupNow.component";

export type MeetupPanel =
  | "meetup"
  | "scheduleMeetup"
  | "mirror"
  | "createMeetupNow";

const MeetupsPage = () => {
  const [activeMeetupPanel, setActiveSchedulePanel] =
    React.useState<MeetupPanel>("meetup");
  const [currentMeetupId, setCurrentMeetupId] = React.useState("");

  const changePanel = React.useCallback(
    (panel: MeetupPanel, meetupId: string = "") => {
      setActiveSchedulePanel(panel);
      setCurrentMeetupId(meetupId);
    },
    [],
  );

  const activePanel = useMemo(() => {
    switch (activeMeetupPanel) {
      case "meetup":
        return <Meetups changePanel={changePanel} />;
      case "scheduleMeetup":
        return <ScheduleMeetup changePanel={changePanel} />;
      case "mirror":
        return (
          <MeetupMirror meetupId={currentMeetupId} changePanel={changePanel} />
        );
      case "createMeetupNow":
        return <CreateMeetupNow changePanel={changePanel} />;
      default:
        return <Meetups changePanel={changePanel} />;
    }
  }, [activeMeetupPanel, currentMeetupId, changePanel]);

  return <SpaceWrapper>{activePanel}</SpaceWrapper>;
};

export default MeetupsPage;
