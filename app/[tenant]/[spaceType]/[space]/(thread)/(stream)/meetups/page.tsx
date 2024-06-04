"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import Meetups from "./partials/meetups/Meetups.component";
import React, { useMemo } from "react";
import MeetupMirror from "../../../meetups/partials/meetupMirror/MeetupMirror.component";
import ScheduleMeetup from "../../../meetups/partials/scheduleMeetup/ScheduleMeetup.component";

export type MeetupPanel = "meetup" | "schedule" | "mirror";

const MeetupsPage = () => {
  const [activeMeetupPanel, setActiveSchedulePanel] =
    React.useState<MeetupPanel>("meetup");

  const changePanel = (panel: MeetupPanel) => {
    setActiveSchedulePanel(panel);
  };

  const activePanel = useMemo(() => {
    switch (activeMeetupPanel) {
      case "meetup":
        return <Meetups changePanel={changePanel} />;
      case "schedule":
        return <ScheduleMeetup changePanel={changePanel} />;
      case "mirror":
        return <MeetupMirror changePanel={changePanel} />;
      default:
        return <Meetups changePanel={changePanel} />;
    }
  }, [activeMeetupPanel]);

  return <SpaceWrapper>{activePanel}</SpaceWrapper>;
};

export default MeetupsPage;
