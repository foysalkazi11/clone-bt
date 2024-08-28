import React from "react";
import Sidemenu from "../../../partials/Sidemenu";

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
      libraries={[]}
      settings={[]}
    />
  );
};

export default SpaceSidemenu;
