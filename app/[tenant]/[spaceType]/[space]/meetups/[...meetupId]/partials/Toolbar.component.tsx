import React, { useCallback } from "react";
import styles from "../page.module.scss";
import {
  faChalkboard,
  faDesktop,
  faMicrophone,
  faVideo,
} from "@fortawesome/pro-solid-svg-icons";
import {
  faEllipsisVertical,
  faFaceSmile,
  faHand,
  faMessageQuestion,
  faRectangleXmark,
  faScreencast,
} from "@fortawesome/pro-regular-svg-icons";
import Tippy from "library/tippy";
import Icon from "@atomic/atoms/Icon/Icon.component";

const tools = [
  {
    name: "Microphone",
    icon: faMicrophone,
  },
  {
    name: "Video",
    icon: faVideo,
  },
  {
    name: "Monitor",
    icon: faDesktop,
  },
  {
    name: "Board",
    icon: faChalkboard,
  },
  {
    name: "Question",
    icon: faMessageQuestion,
  },

  {
    name: "Emoji",
    icon: faFaceSmile,
  },
  {
    name: "Hand",
    icon: faHand,
  },
];

const toolbarMenu = [
  ...tools,
  {
    name: "Close",
    icon: faRectangleXmark,
  },
  {
    name: "More",
    icon: faEllipsisVertical,
  },
];
const toolboxMenu = [
  ...tools,
  {
    name: "Screen Cast",
    icon: faScreencast,
  },
];
const Toolbar = () => {
  const [activeMenus, setActiveMenus] = React.useState([
    "Microphone",
    "Video",
    "Close",
  ]);
  const isActive = useCallback(
    (tool: string) => activeMenus.includes(tool),
    [activeMenus],
  );
  return (
    <div className={styles.toolbarContainer}>
      {toolbarMenu?.map((menu) => (
        <Tippy key={menu.name} content={menu.name}>
          <Icon
            color={isActive(menu.name) ? "primary" : "#707070"}
            icon={menu.icon}
            size={24}
          />
        </Tippy>
      ))}
    </div>
  );
};

const ToolBox = () => {};

export default Toolbar;
