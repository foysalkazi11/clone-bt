"use client";

import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useSwipe from "library/swipeable";
import React from "react";

import styles from "./template.module.scss";
import getCenterWidth from "utils/ui/getCenterWidth";

const StreamTemplate = ({ children }: { children: React.ReactNode }) => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  return (
    <
      // style={getCenterWidth(left, right, isMd)} {...centerPanel}
    >
      <div className={styles.thread}>
        <div className={styles.thread__container}>{children}</div>
      </div>
    </>
  );
};

export default StreamTemplate;
