"use client";
import React, { Fragment, use } from "react";
import HubDashboard from "./partials/HubDashboard.component";
import SpaceDashboard from "./partials/SpaceDashboard.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import EventFocusPanel from "partials/pages/event-interior/EventFocusPanel";

interface StreamProps {
  params: Promise<Params>;
}
const Stream = ({ params }: StreamProps) => {
  const resolvedParams = params instanceof Promise ? use(params) : (params as unknown as Params);
  const isHub = resolvedParams.space === "home";
  const { space } = useSpace();
  const isEventSpace = space.spaceType === SpaceType.Event;

  if (isHub) return <HubDashboard />;
  if (isEventSpace) return <EventFocusPanel />;
  return <SpaceDashboard />;
};

export default Stream;
