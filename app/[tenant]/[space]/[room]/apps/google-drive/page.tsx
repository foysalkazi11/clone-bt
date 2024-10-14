"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment } from "react";
import DynamicTreeView from "./partials/Treeview";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";

import styles from "./page.module.scss";

const GoogleDrivePanel = () => {
  return (
    <Fragment>
      <Actionbar title={GOOGLE_DRIVE.name} image={GOOGLE_DRIVE.image}>
        <IconButton icon={faPlus} variant="outline" />
      </Actionbar>
      <section className={styles.wrapper}>
        <Dropdown
          className="mb-30 mt-10"
          label="Select Drive"
          options={[
            { id: "wahidhoquee@gmail.com", value: "wahidhoquee@gmail.com" },
          ]}
        />
        <hr />
        <DynamicTreeView />
      </section>
    </Fragment>
  );
};

export default GoogleDrivePanel;
