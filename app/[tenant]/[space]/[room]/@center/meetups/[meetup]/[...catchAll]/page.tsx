"use client";
import React, { useEffect } from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/Toolbar.component";
import MeetHome from "./partials/meetHome/MeetHome.component";
import { usePanel } from "context/Panel.context";
import { useMeetupContext } from "context/Meetup.context";
import MeetupLanding from "./partials/meetupLanding/MeetupLanding.component";
import { useMeetupLayout } from "./layout";
import IdleReminder from "./partials/idleReminder/IdleReminder.component";
import EdnReminder from "./partials/endReminder/EndReminder.component";

const MeetupLayout = (props: PageProps) => {
  const { userMeetupStatus } = useMeetupContext();
  const { toolbarPosition } = useMeetupLayout();

  if (!userMeetupStatus.isPreviewed) return <MeetupLanding />;

  return (
    <main className={styles.meetup}>
      {toolbarPosition === "Show - Hide" && <Toolbar />}
      {toolbarPosition === "Dock Top" && <Toolbar />}

      <MeetHome />
      {toolbarPosition === "Dock Bottom" && <Toolbar />}
      <IdleReminder />
      <EdnReminder />
    </main>
  );
};

export default MeetupLayout;
