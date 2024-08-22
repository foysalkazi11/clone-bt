import React from "react";
import Sidemenu from "./partials/Sidemenu";

interface SpaceSidemenuProps {
  params: Params;
}
const SpaceSidemenu = ({ params }: SpaceSidemenuProps) => {
  const { space, room } = params;
  return (
    <Sidemenu
      isHome={space === "home"}
      isRoom={room !== "room"}
      params={params}
      spaces={[]}
      archives={[]}
    />
  );
};

export default SpaceSidemenu;
