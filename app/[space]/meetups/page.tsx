import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import Meetups from "@atomic/templates/Meetups/Meetups.component";
import { useSpace } from "hooks/useSpace";
import React from "react";

const MeetupsPage = () => {
  return (
    <SpaceWrapper>
      <Meetups />
    </SpaceWrapper>
  );
};

export default MeetupsPage;
