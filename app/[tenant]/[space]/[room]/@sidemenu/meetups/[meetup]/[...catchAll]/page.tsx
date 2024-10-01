import React from "react";
import Sidemenu from "../../../partials/Sidemenu";
import {
  LIBRARY_MENU_FOR_MEETUP,
  SETTINGS_MENU_FOR_MEETUP,
  TLink,
} from "data/menu";

interface SpaceSidemenuProps {
  params: Params;
}
const SpaceSidemenu = async ({ params }: SpaceSidemenuProps) => {
  const { space } = params;
  return (
    <Sidemenu
      float
      isHome={space === "home"}
      params={params}
      spaces={[]}
      libraries={LIBRARY_MENU_FOR_MEETUP}
      settings={SETTINGS_MENU_FOR_MEETUP}
    />
  );
};

export default SpaceSidemenu;
