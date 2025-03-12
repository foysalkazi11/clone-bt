"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faGear } from "@fortawesome/pro-regular-svg-icons";
import Spacelist from "./partials/Spacelist";
import Dashboard from "./partials/Dashboard";

interface StreamProps {
  params: Params;
}
const Stream = ({ params }: StreamProps) => {
  const isHub = params.space === "home";
  return (
    <Fragment>
      <Actionbar title={isHub ? "Streams" : "Dashboard"}>
        <IconButton icon={faGear} variant="outline" />
      </Actionbar>
      <div className="p-8">{isHub ? <Spacelist /> : <Dashboard />}</div>
    </Fragment>
  );
};

export default Stream;
