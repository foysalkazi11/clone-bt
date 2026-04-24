"use client";
import React, { Fragment } from "react";
import HubDashboard from "./partials/HubDashboard.component";
import SpaceDashboard from "./partials/SpaceDashboard.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import CommunityFocusPanel from "partials/pages/community/CommunityFocusPanel";
import { useParams } from "next/navigation";

const Stream = () => {
  const { space } = useParams() as Params;
  const isHub = space === "home";
  const { space: spaceData } = useSpace();
  const isCommunity = spaceData.spaceType === SpaceType.Community;

  if (isHub) return <HubDashboard />;
  if (isCommunity) return <CommunityFocusPanel />;
  return <SpaceDashboard />;
};

export default Stream;
