"use client";
import React, { useEffect } from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/Toolbar.component";
import MeetHome from "./partials/meetHome/MeetHome.component";
import { usePanel } from "context/Panel.context";

const MeetupLayout = (props: PageProps) => {
  return (
    <main className={styles.meetup}>
      <Toolbar />
      <MeetHome />
    </main>
  );
};

export default MeetupLayout;
