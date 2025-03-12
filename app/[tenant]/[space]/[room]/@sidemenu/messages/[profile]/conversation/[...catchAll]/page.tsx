import React from "react";
import {
  faCircleUser,
  faThumbTack,
  faRocket,
  faToolbox,
  faFolders,
  faPenToSquare,
  faListCheck,
  faChalkboard,
  faNotes,
} from "@fortawesome/pro-light-svg-icons";
import routes from "routes";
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
          link: routes.library.shelves,
          title: "Shelves",
          icon: faFolders,
        },
        {
          link: getRoute(profile, routes.library.participants),
          title: "Participants",
          icon: faCircleUser,
        },
        {
          link: getRoute(profile, routes.library.apps),
          title: "Apps",
          icon: faRocket,
        },
        {
          link: ``,
          title: "Toolbox",
          icon: faToolbox,
          submenu: [
            {
              link: ``,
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
      settings={[]}
    />
  );
};

export default SpaceSidemenu;

function getRoute(chatId: string, url?: string) {
  return `${routes.library.messages}/${chatId}/conversation/${url}`;
}
