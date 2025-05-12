"use client";
import React from "react";
import Sidemenu from "../../../partials/Sidemenu";
import {
  LIBRARY_MENU_FOR_MEET,
  SETTINGS_MENU_FOR_MEETUP,
  LIBRARY_MENU_FOR_MEET_NOW,
  TLink,
  LIBRARY_MENU_FOR_MEETING,
  LIBRARY_MENU_FOR_MEETING_FOR_GUEST,
} from "data/menu";
import { useMeetupContext } from "context/Meetup.context";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useUser } from "context/Auth.context";

const SpaceSidemenu = ({ params, searchParams }: PageProps) => {
  const chatId = searchParams["chatId"];

  const { userMeetupStatus, meetupId, currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;
  const viewStatus = searchParams["viewStatus"];

  const { id } = useUser();
  // const currentMeetup = React.useMemo(
  //   () => currentMeetups?.findMeetup(meetupId),
  //   [currentMeetups, meetupId],
  // );

  //console.log({ currentMeetup });

  const meetUpLibraryMenu = React.useMemo(() => {
    if (!currentMeetup?.type) return [];
    let menu: TLink[] = [];
    switch (currentMeetup?.type) {
      case AVMeetupType.DMMeet:
        menu = LIBRARY_MENU_FOR_MEET;
        break;
      case AVMeetupType.Meeting:
        menu = LIBRARY_MENU_FOR_MEET_NOW;
        break;
      case AVMeetupType.ScheduledMeeting:
        menu =
          viewStatus === "past"
            ? LIBRARY_MENU_FOR_MEETING.filter((menu) => menu.title !== "Stream")
            : id
              ? LIBRARY_MENU_FOR_MEETING
              : LIBRARY_MENU_FOR_MEETING.filter(
                  (menu) => menu.title === "Stream",
                );
        break;

      default:
        menu = LIBRARY_MENU_FOR_MEET_NOW;
        break;
    }

    return menu;
  }, [currentMeetup?.type, id, viewStatus]);

  if (!userMeetupStatus?.isJoined) return null;

  return (
    <Sidemenu
      float={viewStatus ? viewStatus !== "past" : false}
      isHome={false}
      params={params}
      // spaces={[]}
      libraries={meetUpLibraryMenu}
      settings={SETTINGS_MENU_FOR_MEETUP}
    />
  );
};

export default SpaceSidemenu;
