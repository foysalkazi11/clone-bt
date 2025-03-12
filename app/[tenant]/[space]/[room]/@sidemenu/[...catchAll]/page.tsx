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
  faPenToSquare,
  faListCheck,
  faChalkboard,
  faNotes,
  faFolders,
  faMessages,
  faCommentLines,
  faToolbox,
} from "@fortawesome/pro-light-svg-icons";
import {
  faCameraWeb as faCameraWebSolid,
  faCircleUser as faCircleUserSolid,
  faDoorClosed as faDoorClosedSolid,
  faThumbTack as faThumbTackSolid,
  faAt as faAtSolid,
  faMessageDots as faMessageDotsSolid,
  faRocket as faRocketSolid,
  faLayerGroup as faLayerGroupSolid,
  faMessagePen as faMessagePenSolid,
  faFolders as faFoldersSolid,
  faMessages as faMessagesSolid,
  faCommentLines as faCommentLinesSolid,
} from "@fortawesome/pro-solid-svg-icons";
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
                iconSolid: faMessagesSolid,
                submenu: [
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "SAVED",
                    )}`,
                    title: "Saved Items",
                    icon: faThumbTack,
                    iconSolid: faThumbTackSolid,
                  },
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "MENTIONS",
                    )}`,
                    title: "Mentions",
                    icon: faAt,
                    iconSolid: faAtSolid,
                  },
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "CONTENTS",
                    )}`,
                    title: "Content",
                    icon: faLayerGroup,
                    iconSolid: faLayerGroupSolid,
                  },
                  {
                    link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
                      "COMMENTS",
                    )}`,
                    title: "Comments",
                    icon: faCommentLines,
                    iconSolid: faCommentLinesSolid,
                  },
                ],
              },
            ]
          : []),
        {
          link: routes.library.shelves,
          title: "Shelves",
          icon: faFolders,
          iconSolid: faFoldersSolid,
        },
        {
          link: routes.library.meetups,
          title: "Meetups",
          icon: faCameraWeb,
          iconSolid: faCameraWebSolid,
        },
        {
          link: routes.library.participants,
          title: "Participants",
          icon: faCircleUser,
          iconSolid: faCircleUserSolid,
        },
        ...(isRoom
          ? []
          : [
              {
                link: routes.library.rooms,
                title: "Rooms",
                icon: faDoorClosed,
                iconSolid: faDoorClosedSolid,
              },
            ]),
        {
          link: routes.library.messages,
          title: "Direct Messages",
          icon: faMessageDots,
          iconSolid: faMessageDotsSolid,
        },
        {
          link: routes.library.apps,
          title: "Apps",
          icon: faRocket,
          iconSolid: faRocketSolid,
        },
        {
          link: routes.library.stream,
          title: "Toolbox",
          icon: faToolbox,
          submenu: [
            {
              link: routes.library.blogs,
              title: "Posts",
              icon: faPenToSquare,
            },
            {
              link: ``,
              title: "Notes",
              icon: faNotes,
            },
            {
              link: ``,
              title: "Canvas",
              icon: faChalkboard,
            },
            {
              link: ``,
              title: "Task",
              icon: faListCheck,
            },
          ],
        },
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
