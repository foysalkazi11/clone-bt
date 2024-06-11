"use client";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import React, { Fragment, useMemo } from "react";

import styles from "./layout.module.scss";
import Panel from "@atomic/molecules/Panel/Panel.component";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import { TSpaceType, SETTINGS_MENU, LIBRARY_MENU } from "data/menu";
import useSwipe from "library/swipeable";
import { useParams, usePathname } from "next/navigation";
import isClient from "utils/server/isClient";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const StreamLayout = ({ children }: any) => {
  const isMd = useMediaQuery("md");
  const { left, right, onToggle } = usePanel();

  const centerPanel = useSwipe({
    onSwipedLeft: () => onToggle("right"),
    onSwipedRight: () => onToggle("left"),
  });
  const rightPanel = useSwipe({
    onSwipedRight: () => onToggle("right"),
  });

  const params = useParams<{ spaceType: TSpaceType; space: string }>();
  const pathname = usePathname();
  const icon = useMemo(() => {
    const activeMenu = pathname?.split(`${params.space}/`)[1] || "";
    const isSettingsMenu = pathname.includes("/settings");
    const menulist = isSettingsMenu
      ? SETTINGS_MENU[params.spaceType]
      : LIBRARY_MENU;

    return menulist.find((item) => item.link === activeMenu)?.icon;
  }, [params, pathname]);

  return (
    <Fragment>
      <div style={getCenterWidth(left, right, isMd)} {...centerPanel}>
        <div className={styles.centerpanel}>
          <SpaceThread key="Thread" />
        </div>
      </div>
      <Panel
        width={right ? "33%" : "0%"}
        icon={icon}
        always
        direction="right"
        open={right}
        onToggle={() => onToggle("right")}
      >
        <div style={{ height: "100%" }} {...rightPanel}>
          {children}
        </div>
      </Panel>
    </Fragment>
  );
};

export default StreamLayout;

const getCenterWidth = (left: boolean, right: boolean, isMobile: boolean) => {
  if (isMobile) return { width: "100%" };
  if (left && right) {
    return { width: "50%" };
  } else if (left && !right) {
    return { width: "83%" };
  } else if (!left && right) {
    return { width: "67%" };
  } else {
    return { width: "100%" };
  }
};
