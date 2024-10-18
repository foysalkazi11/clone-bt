"use client";
import React, { useEffect } from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/Toolbar.component";
import MeetHome from "./partials/meetHome/MeetHome.component";
import { usePanel } from "context/Panel.context";
import { useMeetupContext } from "context/Meetup.context";
import MeetupLanding from "./partials/meetupLanding/MeetupLanding.component";

const MeetupLayout = (props: PageProps) => {
  const { userMeetupStatus } = useMeetupContext();

  if (!userMeetupStatus.isPreviewed) return <MeetupLanding />;

  return (
    <main className={styles.meetup}>
      <Toolbar />
      <MeetHome />
    </main>
  );
};

export default MeetupLayout;
