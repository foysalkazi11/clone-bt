"use client";
import React from "react";
import {
  faCameraWeb,
  faCircleUser,
  faDoorClosed,
  faThumbTack,
  faAt,
  faMessageDots,
  faRocket,
  faLayerGroup,
  faPenToSquare,
  faListCheck,
  faChalkboard,
  faNotes,
  faFolders,
  faMessages,
  faCommentLines,
  faToolbox,
  faBagShopping as faBagShoppingLight,
  faImages,
} from "@fortawesome/pro-light-svg-icons";
import {
  faCameraWeb as faCameraWebSolid,
  faCircleUser as faCircleUserSolid,
  faDoorClosed as faDoorClosedSolid,
  faThumbTack as faThumbTackSolid,
  faAt as faAtSolid,
  faMessageDots as faMessageDotsSolid,
  faRocket as faRocketSolid,
  faLayerGroup as faLayerGroupSolid,
  faMessagePen as faMessagePenSolid,
  faFolders as faFoldersSolid,
  faMessages as faMessagesSolid,
  faCommentLines as faCommentLinesSolid,
  faBagShopping,
  faImages as faImagesSolid,
} from "@fortawesome/pro-solid-svg-icons";
import routes from "routes";
import { useParams } from "next/navigation";
import { SpaceType } from "@type/graphql";
import Sidemenu from "../partials/Sidemenu";
import { ROOM_SETTINGS_MENU, SPACE_SETTINGS_MENU, EVENT_LIBRARY_MENU } from "data/menu";
import { useSpace } from "context/Space.context";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { useFitContext } from "context/Fit.context";

// ── Main sidemenu ─────────────────────────────────────────────────────────────
const SpaceSidemenu = () => {
  const params = useParams() as Params;
  const { space, room } = params;
  const isHome = space === "home";
  const isRoom = room !== "room";
  const { accessibleMenu } = useUserRoleAccess();
  const spaceData = useSpace()?.space;
  const isEventSpace = spaceData?.spaceType === SpaceType.Event;
  const { photoAlbumEnabled } = useFitContext();

  const libraryMenus = accessibleMenu([
    {
      link: routes.library.stream,
      title: "Stream",
      icon: faMessages,
      iconSolid: faMessagesSolid,
      submenu: [
        {
          link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
            "SAVED",
          )}`,
          title: "Saved Items",
          icon: faThumbTack,
          iconSolid: faThumbTackSolid,
        },
        {
          link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
            "MENTIONS",
          )}`,
          title: "Mentions",
          icon: faAt,
          iconSolid: faAtSolid,
        },
        {
          link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
            "CONTENTS",
          )}`,
          title: "Content",
          icon: faLayerGroup,
          iconSolid: faLayerGroupSolid,
        },
        {
          link: `${routes.library.stream}?${SearchParams.MESSAGE_TYPE}=${encodeURIComponent(
            "COMMENTS",
          )}`,
          title: "Comments",
          icon: faCommentLines,
          iconSolid: faCommentLinesSolid,
        },
      ],
    },
    {
      link: routes.library.shelves,
      title: "Shelves",
      icon: faFolders,
      iconSolid: faFoldersSolid,
    },
    {
      link: routes.library.meetups,
      title: "Meetups",
      icon: faCameraWeb,
      iconSolid: faCameraWebSolid,
    },
    {
      link: routes.library.participants,
      title: "Participants",
      icon: faCircleUser,
      iconSolid: faCircleUserSolid,
    },
    ...(isRoom || isHome
      ? []
      : [
          {
            link: routes.library.rooms,
            title: "Rooms",
            icon: faDoorClosed,
            iconSolid: faDoorClosedSolid,
          },
        ]),
    {
      link: routes.library.messages,
      title: "Direct Messages",
      icon: faMessageDots,
      iconSolid: faMessageDotsSolid,
    },
    {
      link: routes.library.apps,
      title: "Apps",
      icon: faRocket,
      iconSolid: faRocketSolid,
    },
    ...(isHome
      ? [
          {
            link: routes.library.shop,
            title: "Shop",
            icon: faBagShoppingLight,
            iconSolid: faBagShopping,
          },
        ]
      : []),
    // Photo Album — shown when photoAlbumEnabled (plan) AND space.albumEnabled (admin toggle).
    ...(photoAlbumEnabled && spaceData?.albumEnabled !== false
      ? [
          {
            link: routes.library.album,
            title: "Photo Album",
            icon: faImages,
            iconSolid: faImagesSolid,
          },
        ]
      : []),
    {
      link: routes.library.tasks,
      title: "Toolbox",
      icon: faToolbox,
      submenu: [
        {
          link: routes.library.blogs,
          title: "Posts",
          icon: faPenToSquare,
        },
        {
          link: ``,
          title: "Notes",
          icon: faNotes,
        },
        {
          link: routes.library.canvas,
          title: "Canvas",
          icon: faChalkboard,
        },
        {
          link: routes.library.tasks,
          title: "Task",
          icon: faListCheck,
        },
      ],
    },
  ]);

  // Build event library sections dynamically so Photo Album can be conditionally injected.
  // The static EVENT_LIBRARY_MENU has a "Photo Gallery" placeholder (non-functional template
  // item) — replace it with the real Photo Album nav entry when the feature is enabled.
  const eventLibrarySections = EVENT_LIBRARY_MENU.map((section) => {
    if (section.section !== "Family Hub") return section;
    return {
      ...section,
      items: [
        ...(photoAlbumEnabled && spaceData?.albumEnabled !== false
          ? [{ link: routes.library.album, title: "Photo Album", icon: faImages, iconSolid: faImagesSolid }]
          : []),
        ...section.items.filter((item) => item.title !== "Photo Gallery"),
      ],
    };
  });

  const spaceTypeForSettings = space === "home"
    ? SpaceType.All
    : isEventSpace
      ? SpaceType.Event
      : SpaceType.Community;

  const settingMenus = accessibleMenu(
    isRoom
      ? ROOM_SETTINGS_MENU
      : SPACE_SETTINGS_MENU[spaceTypeForSettings],
    "settings",
  );

  return (
    <Sidemenu
      isHome={isHome}
      params={params}
      libraries={isEventSpace ? [] : libraryMenus}
      librarySections={isEventSpace ? eventLibrarySections : undefined}
      settings={settingMenus}
    />
  );
};

export default SpaceSidemenu;
