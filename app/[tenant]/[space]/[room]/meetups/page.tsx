"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import Meetups from "./partials/meetups/Meetups.component";
import React, { useEffect, useMemo } from "react";
import MeetupMirror from "./partials/meetupMirror/MeetupMirror.component";
import ScheduleMeetup from "./partials/scheduleMeetup/ScheduleMeetup.component";
import CreateMeetupNow from "./partials/createMeetupNow/CreateMeetupNow.component";
import ScheduleSummeryMeetupView from "./partials/scheduleSummeryMeetupView/ScheduleSummeryMeetupView.component";
import AdminStream from "./partials/adminStream/AdminStream.component";
import { useCreateAndViewMeetupContext } from "context/CreateAndViewMeetupList.context";

export type MeetupPanel =
  | "meetup"
  | "scheduleMeetup"
  | "createMeetupNow"
  | "scheduleMeetupDetailsView"
  | "adminStream";

const MeetupsPage = () => {
  const {
    changePanel,
    updateEditMeetupId,
    editMeetupId,
    userIdForAdminMessage,
    activeMeetupPanel,
  } = useCreateAndViewMeetupContext();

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
      case "adminStream":
        return <AdminStream />;
      default:
        return (
          <Meetups
            updateEditMeetupId={updateEditMeetupId}
            changePanel={changePanel}
          />
        );
    }
  }, [activeMeetupPanel, changePanel, editMeetupId, updateEditMeetupId]);

  return <SpaceWrapper>{activePanel}</SpaceWrapper>;
};

export default MeetupsPage;
