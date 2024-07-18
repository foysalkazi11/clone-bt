"use client";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import React, { Fragment, useMemo } from "react";

import styles from "./layout.module.scss";
import Panel from "@atomic/molecules/Panel/Panel.component";
import { TSpaceType, SETTINGS_MENU, LIBRARY_MENU } from "data/menu";
import useSwipe from "library/swipeable";
import { useParams, usePathname } from "next/navigation";
import isClient from "utils/server/isClient";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import getCenterWidth from "utils/ui/getCenterWidth";
import { faCommentLines, faFolders } from "@fortawesome/pro-light-svg-icons";

const StreamLayout = ({ children }: any) => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });

  const params = useParams<{ spaceType: TSpaceType; space: string }>();
  const pathname = usePathname();
  const icon = useMemo(() => {
    const activeMenu = pathname?.split(`${params.space}/`)[1] || "";
    const isSettingsMenu = pathname.includes("/settings");
    const isArchive = pathname.includes("/archive");
    const comments = pathname.includes("/comments");
    if (isArchive && comments) {
      return faCommentLines;
    }
    if (isArchive) {
      return faFolders;
    }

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
        onToggle={() => toggle("right")}
      >
        <div style={{ height: "100%" }} {...rightPanel}>
          {children}
        </div>
      </Panel>
    </Fragment>
  );
};

export default StreamLayout;
