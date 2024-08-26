"use client";
import React, { Fragment, useMemo } from "react";

import { faCommentLines, faFolders } from "@fortawesome/pro-light-svg-icons";
import { SETTINGS_MENU, LIBRARY_MENU } from "data/menu";

import Panel from "@atomic/molecules/Panel/Panel.component";
import { usePathname } from "next/navigation";
import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";
import { useSpace } from "context/Space.context";

import styles from "./wrapper.module.scss";

const StreamLayout = ({ children }: any) => {
  const { right, toggle } = usePanel();
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });

  const {
    isHome,
    space: { slug, spaceType },
  } = useSpace();

  const pathname = usePathname();
  const isSettingsMenu = pathname.includes("/settings");

  const icon = useMemo(() => {
    const activeMenu = pathname?.split(`${slug}/`)[1] || "";
    const isArchive = pathname.includes("/archive");
    const comments = pathname.includes("/comments");
    if (isArchive && comments) {
      return faCommentLines;
    }
    if (isArchive) {
      return faFolders;
    }

    const menulist = isSettingsMenu ? SETTINGS_MENU[spaceType] : LIBRARY_MENU;

    return menulist.find((item) => activeMenu.startsWith(item.link))?.icon;
  }, [isSettingsMenu, pathname, slug, spaceType]);
  const pages = ["settings/participants", "settings/space-participants"];
  console.log("pathname", pathname);

  const Wrapper =
    (isHome && pathname.includes("settings")) ||
    pathname.includes(`/settings/space-participant`) ||
    pathname.includes(`/settings/room-participant`)
      ? Fragment
      : Panel;

  return (
    <Wrapper
      width={right ? "33%" : "0%"}
      icon={icon}
      always
      direction="right"
      open={right}
      onToggle={() => toggle("right")}
    >
      <div className={styles.rightPanel} {...rightPanel}>
        {children}
      </div>
    </Wrapper>
  );
};

export default StreamLayout;
