import React from "react";
import {
  faCameraWeb,
  faCircleUser,
  faDoorClosed,
  faThumbTack,
  faAt,
  faMessageDots,
  faRocket,
  faLayerGroup,
  faMessagePen,
  faFolders,
  faMessages,
  faCommentLines,
} from "@fortawesome/pro-light-svg-icons";
import routes from "routes";
import { SpaceType } from "@type/graphql";
import Sidemenu from "../partials/Sidemenu";
import { ROOM_SETTINGS_MENU, SPACE_SETTINGS_MENU } from "data/menu";
import { SearchParams } from "@atomic/organism/Threads/types/enums";

interface SpaceSidemenuProps {
  params: Params;
}
const SpaceSidemenu = async ({ params }: SpaceSidemenuProps) => {
  const { space, room } = params;
  const isHome = space === "home";
  const isRoom = room !== "room";

  return (
    <Sidemenu
      isHome={isHome}
      params={params}
      libraries={[
        ...(isHome
          ? [
              {
                link: routes.library.stream,
                title: "Stream",
                icon: faMessages,
                submenu: [
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "SAVED",
                    )}`,
                    title: "Saved Items",
                    icon: faThumbTack,
                  },
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "MENTIONS",
                    )}`,
                    title: "Mentions",
                    icon: faAt,
                  },
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "CONTENTS",
                    )}`,
                    title: "Content",
                    icon: faLayerGroup,
                  },
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "COMMENTS",
                    )}`,
                    title: "Comments",
                    icon: faCommentLines,
                  },
                ],
              },
            ]
          : []),
        { link: routes.library.shelves, title: "Shelves", icon: faFolders },
        { link: routes.library.meetups, title: "Meetups", icon: faCameraWeb },
        {
          link: routes.library.participants,
          title: "Participants",
          icon: faCircleUser,
        },
        ...(isRoom
          ? []
          : [
              {
                link: routes.library.rooms,
                title: "Rooms",
                icon: faDoorClosed,
              },
            ]),
        {
          link: routes.library.messages,
          title: "Direct Messages",
          icon: faMessageDots,
        },
        { link: routes.library.apps, title: "Apps", icon: faRocket },
        { link: routes.library.blogs, title: "Blogs", icon: faMessagePen },
      ]}
      settings={
        isRoom
          ? ROOM_SETTINGS_MENU
          : SPACE_SETTINGS_MENU[
              space === "home" ? SpaceType.All : SpaceType.Community
            ]
      }
    />
  );
};

export default SpaceSidemenu;
