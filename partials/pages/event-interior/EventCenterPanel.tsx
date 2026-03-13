"use client";

import React, { useState } from "react";
import EventActivityHeader from "./EventActivityHeader";
import EventMeetupBanner from "./EventMeetupBanner";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import styles from "./EventCenterPanel.module.scss";

const EventCenterPanel = (): React.ReactElement => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className={styles.eventCenter}>
      <EventActivityHeader />
      <div className={styles.eventCenter__stream}>
        <EventMeetupBanner />
        <SpaceThread key="EventThread" setShowBanner={setShowBanner} />
      </div>
    </div>
  );
};

export default EventCenterPanel;
