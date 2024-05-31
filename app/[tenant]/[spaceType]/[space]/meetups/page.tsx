import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import Meetups from "./partials/meetups/Meetups.component";
import React from "react";
import ScheduleMeetup from "./partials/scheduleMeetup/ScheduleMeetup.component";
import MeetupMirror from "./partials/meetupMirror/MeetupMirror.component";

const MeetupsPage = () => {
  return (
    <SpaceWrapper>
      <Meetups />
    </SpaceWrapper>
  );
};

export default MeetupsPage;
