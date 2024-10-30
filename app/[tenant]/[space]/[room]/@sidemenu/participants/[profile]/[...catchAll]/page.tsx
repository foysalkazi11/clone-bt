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
import Sidemenu from "../../../partials/Sidemenu";

interface SpaceSidemenuProps {
  params: Params & { profile: string };
}
const SpaceSidemenu = async ({ params }: SpaceSidemenuProps) => {
  const { space, profile } = params;

  return (
    <Sidemenu
      float={false}
      isHome={space === "home"}
      params={params}
      libraries={[
        { link: routes.library.meetups, title: "Meetups", icon: faCameraWeb },
        {
          link: getRoute(profile, routes.library.participants),
          title: "Participants",
          icon: faCircleUser,
        },
        { link: routes.library.saved, title: "Saved Items", icon: faThumbTack },
        { link: routes.library.apps, title: "Apps", icon: faRocket },
        {
          link: getRoute(profile, routes.library.contents),
          title: "Contents",
          icon: faLayerGroup,
        },
        { link: routes.library.blogs, title: "Blogs", icon: faMessagePen },
      ]}
      settings={[]}
    />
  );
};

export default SpaceSidemenu;

function getRoute(user: string, url: string) {
  return `${routes.library.participants}/${user}/message/${url}`;
}

// function getSpaceType(space: string, spaces: MySpacesQuery["getMySpaces"]) {
//   return spaces.find((s) => s.slug === space)?.spaceType || SpaceType.All;
// }

// const COMMON_SPACE_DETAILS_SETTINGS_MENU: any = [
//   {
//     link: routes.settings.community.profile,
//     title: "Profile",
//     icon: faCircleUser,
//   },
//   {
//     link: routes.settings.community.participant,
//     title: "Participant",
//     icon: faCircleUser,
//   },
//   {
//     link: routes.settings.community.streams,
//     title: "Streams",
//     icon: faBarsStaggered,
//   },
//   { link: routes.settings.space.market, title: "Meetups", icon: faCameraWeb },
// ];

// const SPACE_SETTINGS_MENU: any = {
//   [SpaceType.All]: [
//     {
//       link: routes.settings.space.dashboard,
//       title: "Dashboard",
//       icon: faChartColumn,
//     },
//     {
//       link: routes.settings.space.profile,
//       title: "Profile",
//       icon: faUser,
//     },
//     { link: routes.settings.space.spaces, title: "Spaces", icon: faGrid2 },
//     {
//       link: routes.settings.space.participants,
//       title: "Participants",
//       icon: faCircleUser,
//     },
//     {
//       link: routes.settings.space.monetize,
//       title: "Monetize",
//       icon: faSackDollar,
//     },
//     { link: routes.settings.space.market, title: "Market", icon: faMegaphone },
//   ],
//   [SpaceType.Community]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
//   [SpaceType.Event]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
//   [SpaceType.Provider]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
//   [SpaceType.Work]: [...COMMON_SPACE_DETAILS_SETTINGS_MENU],
// };

// const ROOM_SETTINGS_MENU: any = [
//   {
//     link: routes.settings.room.profile,
//     title: "Profile",
//     icon: faCircleUser,
//   },

//   {
//     link: routes.settings.room.participant,
//     title: "Participant",
//     icon: faCircleUser,
//   },
// ];
