"use client";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/Toolbar.component";
import MeetHome from "./partials/meetHome/MeetHome.component";

const MeetupLayout = (props: PageProps) => {
  return (
    <Fragment>
      <main className={styles.meetup}>
        <Toolbar />
        <MeetHome />
      </main>
    </Fragment>
  );
};

export default MeetupLayout;
