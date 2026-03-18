"use client";
import React, { Fragment } from "react";
import HubDashboard from "./partials/HubDashboard.component";
import SpaceDashboard from "./partials/SpaceDashboard.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import EventFocusPanel from "partials/pages/event-interior/EventFocusPanel";
import { useParams } from "next/navigation";

const Stream = () => {
  const { space } = useParams() as Params;
  const isHub = space === "home";
  const { space: spaceData } = useSpace();
  const isEventSpace = spaceData.spaceType === SpaceType.Event;

  if (isHub) return <HubDashboard />;
  if (isEventSpace) return <EventFocusPanel />;
  return <SpaceDashboard />;
};

export default Stream;
