"use client";

import React from "react";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import styles from "./CommunityCenterPanel.module.scss";

type CommunityCenterPanelProps = {
  setShowBanner?: (v: boolean) => void;
};

const CommunityCenterPanel = ({
  setShowBanner,
}: CommunityCenterPanelProps): React.ReactElement => {
  return (
    <div className={styles.eventCenter}>
      <div className={styles.eventCenter__stream}>
        <div className={styles.eventCenter__content}>
          <SpaceThread key="EventThread" setShowBanner={setShowBanner ?? (() => {})} />
        </div>
      </div>
    </div>
  );
};

export default CommunityCenterPanel;
