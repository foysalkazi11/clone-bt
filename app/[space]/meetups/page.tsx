import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import Meetups from "app/[space]/meetups/partials/meetups/Meetups.component";
import React from "react";

const MeetupsPage = () => {
  return (
    <SpaceWrapper>
      <Meetups />
    </SpaceWrapper>
  );
};

export default MeetupsPage;
