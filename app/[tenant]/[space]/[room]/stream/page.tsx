"use client";
import React, { Fragment } from "react";
import HubDashboard from "./partials/HubDashboard.component";
import SpaceDashboard from "./partials/SpaceDashboard.component";

interface StreamProps {
  params: Params;
}
const Stream = ({ params }: StreamProps) => {
  const isHub = params.space === "home";
  return isHub ? <HubDashboard /> : <SpaceDashboard />;
};

export default Stream;
