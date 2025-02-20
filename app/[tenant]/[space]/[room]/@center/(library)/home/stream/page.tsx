"use client";

import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import React, { Fragment } from "react";

const Stream = () => {
  return (
    <Fragment>
      <ThreadHeader memberName="Stream" />
      <SpaceThread />
    </Fragment>
  );
};

export default Stream;
