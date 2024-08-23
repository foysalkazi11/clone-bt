import React from "react";
import Sidemenu from "./partials/Sidemenu";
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
  faBarsStaggered,
  faChartColumn,
  faGrid2,
  faMegaphone,
  faSackDollar,
  faUser,
} from "@fortawesome/pro-light-svg-icons";
import routes from "routes";
import { MySpacesQuery, SpaceType } from "@type/graphql";
import { getClient } from "library/apollo/server";
import { GET_MY_SPACES } from "@graphql/space.graphql";

interface SpaceSidemenuProps {
  params: Params;
}
const SpaceSidemenu = async ({ params }: SpaceSidemenuProps) => {
  const { space, room } = params;
  const isHome = space === "home";
  const isRoom = room !== "room";

  const client = getClient();
  const { data } = await client.query({
    query: GET_MY_SPACES,
  });
  const mySpaces = data.getMySpaces;

  return (
    <Sidemenu
      isHome={space === "home"}
      isRoom={room !== "room"}
      params={params}
      spaces={mySpaces}
      libraries={[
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
          : SPACE_SETTINGS_MENU[getSpaceType(space, mySpaces)]
      }
    />
  );
};

export default SpaceSidemenu;

function getSpaceType(space: string, spaces: MySpacesQuery["getMySpaces"]) {
  return spaces.find((s) => s.slug === space)?.spaceType || SpaceType.All;
}

export const COMMON_SPACE_DETAILS_SETTINGS_MENU = [
  {
    link: routes.settings.community.profile,
    title: "Profile",
    icon: faCircleUser,
    size: 30,
  },
  {
    link: routes.settings.community.participant,
    title: "Participant",
    icon: faCircleUser,
  },
  {
    link: routes.settings.community.streams,
    title: "Streams",
    icon: faBarsStaggered,
  },
  { link: routes.settings.space.market, title: "Meetups", icon: faCameraWeb },
];

export const SPACE_SETTINGS_MENU = {
  [SpaceType.All]: [
    {
      link: routes.settings.space.dashboard,
      title: "Dashboard",
      icon: faChartColumn,
    },
    {
      link: routes.settings.space.profile,
      title: "Profile",
      // icon: "profile_multiple",
      icon: faUser,
      size: 30,
    },
    { link: routes.settings.space.spaces, title: "Spaces", icon: faGrid2 },
    {
      link: routes.settings.space.participants,
      title: "Participants",
      icon: faCircleUser,
    },
    {
      link: routes.settings.space.monetize,
      title: "Monetize",
      icon: faSackDollar,
    },
    { link: routes.settings.space.market, title: "Market", icon: faMegaphone },
  ],
  [SpaceType.Community]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  [SpaceType.Event]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  [SpaceType.Provider]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
  [SpaceType.Work]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
};

export const ROOM_SETTINGS_MENU = [
  {
    link: routes.settings.room.profile,
    title: "Profile",
    icon: faCircleUser,
    size: 30,
  },

  {
    link: routes.settings.room.participant,
    title: "Participant",
    icon: faCircleUser,
  },
];
