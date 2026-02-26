"use client";
import React, { use } from "react";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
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
} from "@fortawesome/pro-solid-svg-icons";
import routes from "routes";
import Sidemenu from "../../../../partials/Sidemenu";
import { useUserRoleAccess } from "context/UserRoleAccess.context";

interface SpaceSidemenuProps {
  params: Promise<Params & { chat: string }>;
}
const SpaceSidemenu = (props: SpaceSidemenuProps) => {
  const params = use(props.params);
  const { chat } = params;
  const { accessibleMenu } = useUserRoleAccess();
  const librariesMenu = accessibleMenu([
    {
      link: getRoute(chat, routes.library.stream),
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
      link: getRoute(chat, routes.library.shelves),
      title: "Shelves",
      icon: faFolders,
    },
    {
      link: getRoute(chat, routes.library.participants),
      title: "Participants",
      icon: faCircleUser,
    },
    {
      link: getRoute(chat, routes.library.apps),
      title: "Apps",
      icon: faRocket,
    },
    {
      link: getRoute(chat, routes.library.blogs),
      title: "Toolbox",
      icon: faToolbox,
      submenu: [
        {
          link: getRoute(chat, routes.library.blogs),
          title: "Posts",
          icon: faPenToSquare,
        },
        {
          link: ``,
          title: "Notes",
          icon: faNotes,
        },
        {
          link: ``,
          title: "Canvas",
          icon: faChalkboard,
        },
        {
          link: ``,
          title: "Task",
          icon: faListCheck,
        },
      ],
    },
  ]);
  return (
    <Sidemenu
      float={false}
      isHome={false}
      params={params}
      basePath={getRoute(chat, "")}
      libraries={librariesMenu}
      settings={[]}
    />
  );
};

export default SpaceSidemenu;

function getRoute(chatId: string, url?: string) {
  return `${routes.library.messages}/${chatId}/conversation/${url}`;
}
