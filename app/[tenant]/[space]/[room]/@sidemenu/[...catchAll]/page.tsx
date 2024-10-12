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
  faLockKeyhole,
} from "@fortawesome/pro-light-svg-icons";
import routes from "routes";
import { MySpacesQuery, SpaceType } from "@type/graphql";
import { getClient } from "library/apollo/server";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import Sidemenu from "../partials/Sidemenu";
import { ROOM_SETTINGS_MENU, SPACE_SETTINGS_MENU } from "data/menu";

interface SpaceSidemenuProps {
  params: Params;
}
const SpaceSidemenu = async ({ params }: SpaceSidemenuProps) => {
  const { space, room } = params;
  const isRoom = room !== "room";

  const client = getClient();
  const { data } = await client.query({
    query: GET_MY_SPACES,
  });
  const mySpaces = data.getMySpaces;

  return (
    <Sidemenu
      isHome={space === "home"}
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
