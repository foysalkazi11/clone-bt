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

const StreamLayout = ({ children }: any) => {
  const { panel } = useSpace();
  const { left = true, right = true } = panel;

  const dispatch = useSpaceDispatch();
  const centerPanel = useSwipe({
    onSwipedLeft: () => {
      dispatch({ type: "TOGGLE_PANEL", payload: "right" });
    },
    onSwipedRight: () => {
      dispatch({ type: "TOGGLE_PANEL", payload: "left" });
    },
  });
  const rightPanel = useSwipe({
    onSwipedRight: () => {
      dispatch({ type: "TOGGLE_PANEL", payload: "right" });
    },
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
      <div style={getCenterWidth(left, right)} {...centerPanel}>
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
        onToggle={() =>
          dispatch({
            type: "TOGGLE_PANEL",
            payload: "right",
          })
        }
      >
        <div style={{ height: "100%" }} {...rightPanel}>
          {children}
        </div>
      </Panel>
    </Fragment>
  );
};

export default StreamLayout;

const getCenterWidth = (menu: boolean, settings: boolean) => {
  if (isClient() && !window.matchMedia("(min-width: 768px)").matches)
    return {
      width: "100%",
    };
  if (menu && settings) {
    return { width: "50%" };
  } else if (menu && !settings) {
    return { width: "83%" };
  } else if (!menu && settings) {
    return { width: "67%" };
  } else {
    return { width: "100%" };
  }
};
