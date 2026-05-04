"use client";
import React from "react";
import SpaceDashboard from "./partials/SpaceDashboard.component";
import CommunityFocusPanel from "partials/pages/community/CommunityFocusPanel";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";

const Stream = () => {
  const { space: spaceData } = useSpace();
  const isCommunity = spaceData.spaceType === SpaceType.Community;

  if (isCommunity) return <CommunityFocusPanel />;
  return <SpaceDashboard />;
};

export default Stream;
