import React, { useCallback } from "react";
import styles from "./Toolbar.module.scss";
import {
  faChalkboard,
  faDesktop,
  faMicrophone,
  faVideo,
} from "@fortawesome/pro-solid-svg-icons";
import {
  IconDefinition,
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
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import routes from "routes";
const tools: {
  name: string;
  icon: IconDefinition;
  handler?: () => void;
}[] = [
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

  const navigation = useNavigation();
  const router = useRouter();

  const toolbarMenu = [
    ...tools,
    {
      name: "Close",
      icon: faRectangleXmark,
      handler: () =>
        router.push(navigation.toSpace({ page: routes.library.meetups })),
    },
    // {
    //   name: "More",
    //   icon: faEllipsisVertical,
    // },
  ];

  return (
    <div className={styles.toolbarContainer}>
      {toolbarMenu?.map((menu) => (
        <Icon
          key={menu.name}
          color={isActive(menu.name) ? "var(--primary)" : "var(--foreground)"}
          icon={menu.icon}
          size={24}
          onClick={() => (menu.handler ? menu.handler() : null)}
        />
      ))}
      <TippyPopover content={<ToolBox />}>
        <Icon
          color={isActive("More") ? "var(--primary)" : "var(--foreground)"}
          icon={faEllipsisVertical}
          size={24}
          style={{ cursor: "pointer" }}
        />
      </TippyPopover>
    </div>
  );
};

const ToolBox = () => {
  const toolboxMenu = [
    ...tools,
    {
      name: "Screen Cast",
      icon: faScreencast,
    },
  ];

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
