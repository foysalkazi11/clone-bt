"use client";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import Toolbar from "./tools/Toolbar.component";

const MeetupLayout = () => {
  return (
    <Fragment>
      <div className={styles.meetupContainer}>
        <div className={styles.meetupContainer__meetup}>
          <Toolbar />
        </div>
      </div>
    </Fragment>
  );
};

export default MeetupLayout;
