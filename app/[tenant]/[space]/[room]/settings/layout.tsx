"use client";
import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";
import React from "react";

import styles from "./layout.module.scss";

const SettingsLayout = (props: React.PropsWithChildren) => {
  const { children } = props;

  const { navigate } = usePanel();

  const center = useSwipe({
    onSwipedRight: () => navigate("left"),
  });

  return (
    <div className={styles.container}>
      <div className={styles.container__wrapper} {...center}>
        {children}
      </div>
    </div>
  );
};

export default SettingsLayout;
