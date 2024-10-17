"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { GOOGLE_DRIVE } from "data/apps";
import React, { Fragment, useState } from "react";
import DynamicTreeView from "./partials/Treeview";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";

import styles from "./page.module.scss";
import useAccounts from "./hooks/useAccounts";
import { useDrive } from "./context/Drive.context";

const GoogleDrivePanel = () => {
  const [email, setEmail] = useState("");
  const { driveStatus } = useDrive();

  const users = useAccounts({
    onCompleted: (accounts) => {
      setEmail(accounts[0].email);
    },
  });

  return (
    <Fragment>
      <Actionbar title={GOOGLE_DRIVE.name} image={GOOGLE_DRIVE.image}>
        <IconButton icon={faPlus} variant="outline" />
      </Actionbar>
      <section className={styles.wrapper}>
        <Dropdown
          className="mb-30 mt-10"
          label="Select Drive"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          options={users.map((user) => ({ id: user.email, value: user.email }))}
        />
        <hr />
        <DynamicTreeView email={email} />
      </section>
    </Fragment>
  );
};

export default GoogleDrivePanel;
