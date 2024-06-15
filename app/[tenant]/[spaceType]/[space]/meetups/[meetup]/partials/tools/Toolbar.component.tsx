import React, { useCallback } from "react";
import styles from "../../page.module.scss";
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
import Tippy, { TippyPopover } from "library/tippy";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/atoms/Menu/Menu.component";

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
  // {
  //   name: "More",
  //   icon: faEllipsisVertical,
  // },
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
        <Icon
          key={menu.name}
          color={isActive(menu.name) ? "primary" : "#707070"}
          icon={menu.icon}
          size={24}
        />
      ))}
      <TippyPopover content={<ToolBox />}>
        <Icon
          color={isActive("More") ? "primary" : "#707070"}
          icon={faEllipsisVertical}
          size={24}
          style={{ cursor: "pointer" }}
        />
      </TippyPopover>
    </div>
  );
};

const ToolBox = () => {
  return (
    <div className={styles.toolboxContainer}>
      <div className={styles.toolboxContainer__header}>
        <h3 className={styles.toolboxContainer__headerTitle}>Tools</h3>
        {/* <IconButton icon={faEllipsisVertical} variant="fade"  iconSize={18} /> */}
        <Icon icon={faEllipsisVertical} size={18} />
      </div>
      <div className={styles.toolboxContainer__toolbox}>
        {toolboxMenu?.map((menu) => (
          <Icon key={menu.name} icon={menu.icon} size={24} />
        ))}
      </div>
    </div>
  );
};

export default Toolbar;
