"use client";
import React, { Fragment, use } from "react";
import HubDashboard from "./partials/HubDashboard.component";
import SpaceDashboard from "./partials/SpaceDashboard.component";

interface StreamProps {
  params: Promise<Params>;
}
const Stream = ({ params }: StreamProps) => {
  const resolvedParams = use(params);
  const isHub = resolvedParams.space === "home";
  return isHub ? <HubDashboard /> : <SpaceDashboard />;
};

export default Stream;
