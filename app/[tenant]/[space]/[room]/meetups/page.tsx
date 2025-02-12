"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import Meetups from "./partials/meetups/Meetups.component";
import React, { useEffect, useMemo } from "react";
import MeetupMirror from "./partials/meetupMirror/MeetupMirror.component";
import ScheduleMeetup from "./partials/scheduleMeetup/ScheduleMeetup.component";
import CreateMeetupNow from "./partials/createMeetupNow/CreateMeetupNow.component";
import ScheduleSummeryMeetupView from "./partials/scheduleSummeryMeetupView/ScheduleSummeryMeetupView.component";

export type MeetupPanel =
  | "meetup"
  | "scheduleMeetup"
  | "createMeetupNow"
  | "scheduleMeetupDetailsView";

const MeetupsPage = () => {
  const [activeMeetupPanel, setActiveSchedulePanel] =
    React.useState<MeetupPanel>("meetup");
  const [editMeetupId, setEditMeetupId] = React.useState("");

  const changePanel = React.useCallback(
    (panel: MeetupPanel, editMeetupId: string = "") => {
      setActiveSchedulePanel(panel);
      if (editMeetupId) {
        updateEditMeetupId(editMeetupId);
      }
    },
    [],
  );
  const updateEditMeetupId = (meetupId: string) => {
    setEditMeetupId(meetupId);
  };

  const activePanel = useMemo(() => {
    switch (activeMeetupPanel) {
      case "meetup":
        return (
          <Meetups
            updateEditMeetupId={updateEditMeetupId}
            changePanel={changePanel}
          />
        );
      case "scheduleMeetup":
        return (
          <ScheduleMeetup
            changePanel={changePanel}
            editMeetupId={editMeetupId}
            updateEditMeetupId={updateEditMeetupId}
          />
        );
      // case "mirror":
      //   return (
      //     <MeetupMirror meetupId={currentMeetupId} changePanel={changePanel} />
      //   );
      case "createMeetupNow":
        return (
          <CreateMeetupNow
            editMeetupId={editMeetupId}
            changePanel={changePanel}
            updateEditMeetupId={updateEditMeetupId}
          />
        );
      case "scheduleMeetupDetailsView":
        return (
          <ScheduleSummeryMeetupView
            editMeetupId={editMeetupId}
            changePanel={changePanel}
            updateEditMeetupId={updateEditMeetupId}
          />
        );
      default:
        return (
          <Meetups
            updateEditMeetupId={updateEditMeetupId}
            changePanel={changePanel}
          />
        );
    }
  }, [activeMeetupPanel, changePanel, editMeetupId]);

  return <SpaceWrapper>{activePanel}</SpaceWrapper>;
};

export default MeetupsPage;
