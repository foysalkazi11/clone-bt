"use client";

import React from "react";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import styles from "./HubCenterPanel.module.scss";

const HubCenterPanel = (): React.ReactElement => {
  return (
    <div className={styles.hub}>
      <ThreadHeader memberName="Hub" />
    </div>
  );
};

export default HubCenterPanel;
