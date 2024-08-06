"use client";
import React, { Fragment, useMemo } from "react";

import { faCommentLines, faFolders } from "@fortawesome/pro-light-svg-icons";
import { TSpaceType, SETTINGS_MENU, LIBRARY_MENU } from "data/menu";

import Panel from "@atomic/molecules/Panel/Panel.component";
import { useParams, usePathname } from "next/navigation";
import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";
import { useSpace } from "context/Space.context";
import useNavigation from "hooks/useNavigation";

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

  const icon = useMemo(() => {
    const activeMenu = pathname?.split(`${slug}/`)[1] || "";
    const isSettingsMenu = pathname.includes("/settings");
    const isArchive = pathname.includes("/archive");
    const comments = pathname.includes("/comments");
    if (isArchive && comments) {
      return faCommentLines;
    }
    if (isArchive) {
      return faFolders;
    }

    const menulist = isSettingsMenu ? SETTINGS_MENU[spaceType] : LIBRARY_MENU;

    return menulist.find((item) => item.link === activeMenu)?.icon;
  }, [pathname, slug, spaceType]);

  // if (isHome && pathname.includes("settings")) return <Fragment></Fragment>;

  return (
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
  );
};

export default StreamLayout;
