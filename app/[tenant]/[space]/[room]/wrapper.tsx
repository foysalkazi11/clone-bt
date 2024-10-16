"use client";
import React, { Fragment, useMemo } from "react";

import { faCommentLines, faFolders } from "@fortawesome/pro-light-svg-icons";
import { SPACE_SETTINGS_MENU, LIBRARY_MENU } from "data/menu";

import Panel from "@atomic/molecules/Panel/Panel.component";
import { useParams, usePathname } from "next/navigation";
import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";
import { useSpace } from "context/Space.context";

import styles from "./wrapper.module.scss";
import { useRoom } from "context/Room.context";
import { useMeetupContext } from "context/Meetup.context";

const StreamLayout = ({ children }: any) => {
  const { right, toggle } = usePanel();
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });
  const params = useParams();
  const {
    isHome,
    space: { slug, spaceType },
  } = useSpace();
  const { isRoom, roomSlug } = useRoom();
  const { userMeetupStatus } = useMeetupContext();
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;

  const pathname = usePathname();
  const isSettingsMenu = pathname.includes("/settings");

  const icon = useMemo(() => {
    const activeMenu =
      pathname?.split(
        isRoom ? `/${slug}/rooms/${roomSlug}/` : `/${slug}/`,
      )[1] || "";
    const isArchive = pathname.includes("/archive");
    const comments = pathname.includes("/comments");
    if (isArchive && comments) {
      return faCommentLines;
    }
    if (isArchive) {
      return faFolders;
    }

    const menulist = isSettingsMenu
      ? SPACE_SETTINGS_MENU[spaceType]
      : LIBRARY_MENU;

    return menulist.find((item) => activeMenu.startsWith(item.link))?.icon;
  }, [isRoom, isSettingsMenu, pathname, roomSlug, slug, spaceType]);

  const settingsPaths = [
    "settings",
    "/settings/space-participant",
    "/settings/room-participant",
    "/settings/invited",
  ];

  const isSettingsPath = (pathname: string) => {
    return settingsPaths.some((path) => pathname.includes(path));
  };

  // const Wrapper =
  //   (isHome && isSettingsPath(pathname)) || isSettingsPath(pathname)
  //     ? Fragment
  //     : Panel;

  // const Wrapper =
  //   (isHome && pathname.includes("settings")) ||
  //   pathname.includes("/settings/space-participant") ||
  //   pathname.includes("/settings/room-participant") ||
  //   pathname.includes("/settings/invited")
  //     ? Fragment
  //     : Panel;

  const Wrapper = pathname.includes("/settings") ? Fragment : Panel;
  if (isMeetup && !userMeetupStatus?.isJoined) return null;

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
