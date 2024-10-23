"use client";
import React from "react";
import Sidemenu from "../../../partials/Sidemenu";
import {
  LIBRARY_MENU_FOR_MEETUP,
  SETTINGS_MENU_FOR_MEETUP,
  TLink,
} from "data/menu";
import { useMeetupContext } from "context/Meetup.context";

interface SpaceSidemenuProps {
  params: Params;
}
const SpaceSidemenu = ({ params }: SpaceSidemenuProps) => {
  const { space } = params;

  const { userMeetupStatus } = useMeetupContext();

  if (!userMeetupStatus?.isJoined) return null;
  return (
    <Sidemenu
      float
      isHome={space === "home"}
      params={params}
      // spaces={[]}
      libraries={LIBRARY_MENU_FOR_MEETUP}
      settings={SETTINGS_MENU_FOR_MEETUP}
    />
  );
};

export default SpaceSidemenu;
