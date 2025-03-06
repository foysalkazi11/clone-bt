"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faGear } from "@fortawesome/pro-regular-svg-icons";
import Spacelist from "../partials/Spacelist";

const StreamFilter = () => {
  return (
    <Fragment>
      <Actionbar title="Streams">
        <IconButton icon={faGear} variant="outline" />
      </Actionbar>
      <div className="px-8 py-8">
        <Spacelist />
      </div>
    </Fragment>
  );
};

export default StreamFilter;
