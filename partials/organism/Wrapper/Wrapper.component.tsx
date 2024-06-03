"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import React, { CSSProperties, Fragment, ReactNode, useMemo } from "react";
import styles from "./Wrapper.module.scss";
import SpaceThread from "../Threads/Space/SpaceThread.component";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import useSwipe from "library/swipeable";
import { TSpaceType, SETTINGS_MENU, LIBRARY_MENU } from "data/menu";
import { useParams, usePathname } from "next/navigation";
import isClient from "utils/server/isClient";

interface SpaceWrapperProps {
  children: ReactNode | ReactNode[];
}
const SpaceWrapper = (props: SpaceWrapperProps) => {
  const { children } = props;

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

  const [CenterPanel, RightPanel] = useMemo(() => {
    const withFeed = [<SpaceThread key="Thread" />, children];
    if (React.Children.count(children) === 1) {
      return withFeed;
    } else {
      // @ts-ignore
      if (!children[0]) return withFeed;
      return [(children as ReactNode[])[0], (children as ReactNode[]).slice(1)];
    }
  }, [children]);

  return (
    <Fragment>
      <div style={getCenterWidth(left, right)} {...centerPanel}>
        <div className={styles.centerpanel}> {CenterPanel}</div>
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
          {RightPanel}
        </div>
      </Panel>
    </Fragment>
  );
};

export default SpaceWrapper;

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

interface AdminWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode | ReactNode[];
  padding?: CSSProperties["padding"];
}
export const AdminWrapper = (props: AdminWrapperProps) => {
  const { children, padding, ...divProps } = props;

  const dispatch = useSpaceDispatch();

  const centerPanel = useSwipe({
    onSwipedRight: () => {
      dispatch({ type: "TOGGLE_PANEL", payload: "left" });
    },
  });

  return (
    <div style={{ width: "100%" }}>
      <div
        className={styles.wrapper}
        style={{ padding }}
        {...divProps}
        {...centerPanel}
      >
        {children}
      </div>
    </div>
  );
};
