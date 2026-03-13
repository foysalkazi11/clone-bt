"use client";
import React, { use } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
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
import { useUserRoleAccess } from "context/UserRoleAccess.context";

const SpaceSidemenu = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE);
  const chatId = searchParams["chatId"];

  const { userMeetupStatus, meetupId, currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;
  const viewStatus = searchParams["viewStatus"];
  const { accessibleMenu } = useUserRoleAccess();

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
            : LIBRARY_MENU_FOR_MEETING;
        // : id
        //   ? LIBRARY_MENU_FOR_MEETING
        //   : LIBRARY_MENU_FOR_MEETING.filter(
        //       (menu) => menu.title === "Stream",
        //     );
        break;

      default:
        menu = LIBRARY_MENU_FOR_MEET_NOW;
        break;
    }

    return menu;
  }, [currentMeetup?.type, viewStatus]);

  const meetupMenu = accessibleMenu(meetUpLibraryMenu, "library");

  if (!userMeetupStatus?.isJoined) return null;

  return (
    <Sidemenu
      float={viewStatus ? viewStatus !== "past" : false}
      isHome={false}
      params={params}
      // spaces={[]}
      libraries={meetupMenu}
      settings={SETTINGS_MENU_FOR_MEETUP}
    />
  );
};

export default SpaceSidemenu;
