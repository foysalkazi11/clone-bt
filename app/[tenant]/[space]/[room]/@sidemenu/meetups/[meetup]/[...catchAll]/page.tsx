"use client";
import React from "react";
import Sidemenu from "../../../partials/Sidemenu";
import {
  LIBRARY_MENU_FOR_MEET,
  SETTINGS_MENU_FOR_MEETUP,
  LIBRARY_MENU_FOR_MEET_NOW,
  TLink,
} from "data/menu";
import { useMeetupContext } from "context/Meetup.context";

const SpaceSidemenu = ({ params, searchParams }: PageProps) => {
  const chatId = searchParams["chatId"];

  const { userMeetupStatus } = useMeetupContext();

  if (!userMeetupStatus?.isJoined) return null;

  return (
    <Sidemenu
      float
      isHome={false}
      params={params}
      // spaces={[]}
      libraries={chatId ? LIBRARY_MENU_FOR_MEET : LIBRARY_MENU_FOR_MEET_NOW}
      settings={SETTINGS_MENU_FOR_MEETUP}
    />
  );
};

export default SpaceSidemenu;
