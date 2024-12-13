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
import Sidemenu from "../../../../partials/Sidemenu";

interface SpaceSidemenuProps {
  params: Params & { profile: string };
}
const SpaceSidemenu = async ({ params }: SpaceSidemenuProps) => {
  const { space, profile } = params;

  return (
    <Sidemenu
      float={false}
      isHome={false}
      params={params}
      basePath={getRoute(profile, "")}
      libraries={[
        {
          link: getRoute(profile, routes.library.participants),
          title: "Participants",
          icon: faCircleUser,
        },
        {
          link: getRoute(profile, routes.library.saved),
          title: "Saved Items",
          icon: faThumbTack,
        },
        {
          link: getRoute(profile, routes.library.apps),
          title: "Apps",
          icon: faRocket,
        },
        {
          link: getRoute(profile, routes.library.contents),
          title: "Contents",
          icon: faLayerGroup,
        },
      ]}
      settings={[]}
    />
  );
};

export default SpaceSidemenu;

function getRoute(chatId: string, url?: string) {
  return `${routes.library.messages}/${chatId}/conversation/${url}`;
}
