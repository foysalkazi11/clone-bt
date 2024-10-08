"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment } from "react";
import Filesystem from "./partials/Filesystem";
import CustomDynamicTree from "./partials/Tree";
import DynamicTreeView from "./partials/Treeview";

const GoogleDrivePanel = () => {
  return (
    <Fragment>
      <Actionbar
        title={GOOGLE_DRIVE.name}
        image={GOOGLE_DRIVE.image}
        onBack={() => ""}
      >
        <IconButton icon={faPlus} />
      </Actionbar>
      <DynamicTreeView />
      {/* <CustomDynamicTree /> */}
      {/* <Filesystem /> */}
      {/* <Demo /> */}
    </Fragment>
  );
};

export default GoogleDrivePanel;
