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
import { MySpacesQuery, SpaceType } from "@type/graphql";
import { getClient } from "library/apollo/server";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import Sidemenu from "../partials/Sidemenu";
import { ROOM_SETTINGS_MENU, SPACE_SETTINGS_MENU } from "data/menu";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

interface SpaceSidemenuProps {
  params: Params;
}
const SpaceSidemenu = async ({ params }: SpaceSidemenuProps) => {
  const { space, room } = params;
  const isRoom = room !== "room";

  return (
    <Sidemenu
      isHome={space === "home"}
      params={params}
      libraries={[
        {
          link: routes.library.meetups,
          title: "Stream",
          icon: faMessages,
          submenu: [
            {
              link: routes.library.saved,
              title: "Saved Items",
              icon: faThumbTack,
            },
            { link: routes.library.mentions, title: "Mentions", icon: faAt },
            {
              link: routes.library.contents,
              title: "Content",
              icon: faLayerGroup,
            },
            {
              link: routes.library.contents,
              title: "Comments",
              icon: faCommentLines,
            },
          ],
        },
        { link: routes.library.meetups, title: "Meetups", icon: faCameraWeb },
        { link: routes.library.shelves, title: "Shelves", icon: faFolders },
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
        { link: routes.library.saved, title: "Saved Items", icon: faThumbTack },
        { link: routes.library.mentions, title: "Mentions", icon: faAt },
        {
          link: routes.library.messages,
          title: "Direct Messages",
          icon: faMessageDots,
        },
        { link: routes.library.apps, title: "Apps", icon: faRocket },
        { link: routes.library.contents, title: "Content", icon: faLayerGroup },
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
