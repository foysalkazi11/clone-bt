"use client";
import React, { Fragment, useMemo } from "react";

import { faCommentLines, faFolders } from "@fortawesome/pro-light-svg-icons";
import {
  SPACE_SETTINGS_MENU,
  LIBRARY_MENU,
  TLink,
  LIBRARY_MENU_FOR_MEET,
  LIBRARY_MENU_FOR_MEET_NOW,
  SETTINGS_MENU_FOR_MEETUP,
} from "data/menu";

import Panel from "@atomic/molecules/Panel/Panel.component";
import { useParams, usePathname, useRouter } from "next/navigation";
import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";
import { useSpace } from "context/Space.context";

import styles from "./wrapper.module.scss";
import { useRoom } from "context/Room.context";
import { useMeetupContext } from "context/Meetup.context";
import { SpaceType } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { usePreview } from "@av-meetup-react/contexts/preview";
import { useMeetupActions } from "@av-meetup-react/contexts";
import { faMirror } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const StreamLayout = ({ children }: any) => {
  const { right, left, toggle, closePanel } = usePanel();
  const params = useParams<Params>();
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });
  const {
    space: { spaceType },
  } = useSpace();
  const { userMeetupStatus, isMeetup } = useMeetupContext();

  const navigate = useNavigation();
  const isRoom = params?.room !== "room";
  const router = useRouter();
  const pathname = usePathname();
  const Wrapper = pathname.includes("/settings") ? Fragment : Panel;
  const { actions } = usePreview();
  const meetupActions = useMeetupActions();
  const isTablet = useMediaQuery("lg");
  const isMobile = useMediaQuery("md");

  if (isMeetup && !userMeetupStatus?.isJoined) return null;

  const togglePanel = () => {
    if (isMeetup && pathname.includes("/mirror") && right) {
      toggle("right");
      if (left && isTablet && !isMobile) closePanel("left");
      const streamRoute = navigate.toSpace(
        {
          page: routes.library_meetup.stream,
        },
        isRoom,
        isMeetup,
      );
      //actions.applyPreviewChanges();
      meetupActions.resume();
      router.push(streamRoute);
    } else {
      toggle("right");
      if (left && isTablet && !isMobile) closePanel("left");
    }
  };

  return (
    <Wrapper
      width={right ? "33%" : "0%"}
      icon={getIcon(pathname, params, spaceType)}
      always
      direction="right"
      open={right}
      onToggle={togglePanel}
    >
      <div className={styles.rightPanel} {...rightPanel}>
        {children}
      </div>
    </Wrapper>
  );
};

export default StreamLayout;

function getIcon(pathname: string, params: Params, spaceType: SpaceType) {
  // Archives Menu
  if (pathname.includes("/archive")) {
    if (pathname.includes("/comments")) return faCommentLines;
    else return faFolders;
  }
  // mirror Menu
  if (pathname.includes("/mirror")) {
    return faMirror;
  }

  // Room Panel
  if (params.room && params.room !== "room") {
    return findMenu({
      menus: LIBRARY_MENU,
      pathname,
      splitter: params.room,
    });
  }
  // Meetup Panel
  else if (params.meetup) {
    return findMenu({
      menus: [...LIBRARY_MENU_FOR_MEET_NOW, ...SETTINGS_MENU_FOR_MEETUP],
      pathname,
      splitter: params.meetup,
    });
  }
  // Direct Message Panel
  else if (params.profile) {
    return findMenu({
      menus: LIBRARY_MENU,
      pathname,
      splitter: `${params.profile}/conversation`,
    });
  }
  // Settings
  else if (pathname.includes("/settings")) {
    return findMenu({
      menus: SPACE_SETTINGS_MENU[spaceType],
      pathname,
      splitter: "settings",
    });
  }
  // Space Message Panel
  else {
    return findMenu({
      menus: LIBRARY_MENU,
      pathname,
      splitter: params.space,
    });
  }
}
interface IFindMenu {
  menus: TLink[];
  pathname: string;
  splitter: string;
}
function findMenu(args: IFindMenu) {
  const { menus, pathname, splitter } = args;
  const activeMenu = pathname.split(`${splitter}/`)[1];
  const icon = menus.find((item) => activeMenu?.startsWith(item.link))?.icon;
  return icon;
}
