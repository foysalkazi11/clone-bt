"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment } from "react";
import DynamicTreeView from "./partials/Treeview";
import { DriveProvider } from "./context/Drive.context";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";

import styles from "./page.module.scss";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";

const GoogleDrivePanel = () => {
  return (
    <Fragment>
      <Actionbar title={GOOGLE_DRIVE.name} image={GOOGLE_DRIVE.image}>
        <IconButton icon={faPlus} variant="outline" />
      </Actionbar>
      <section className={styles.wrapper}>
        {/* <Combobox options={[{  label: "All", value: "" }]}>() </Combobox> */}
        <hr />
        <DynamicTreeView />
      </section>
    </Fragment>
  );
};

export default GoogleDrivePanel;
