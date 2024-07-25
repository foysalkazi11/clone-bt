"use client";

import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./default.module.scss";
import useSwipe from "library/swipeable";

const ThreadView = () => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  return (
    <div style={getCenterWidth(left, right, isMd)} {...centerPanel}>
      <div className={styles.centerpanel}>
        <SpaceThread key="Thread" />
      </div>
    </div>
  );
};

export default ThreadView;
