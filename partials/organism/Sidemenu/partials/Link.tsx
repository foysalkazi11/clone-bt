import Icon from "@atomic/atoms/Icon/Icon.component";
import { TLink } from "data/menu";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import Anchor from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef } from "react";

import styles from "../Sidemenu.module.scss";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import usePanelNavigation from "hooks/usePanelNavigation";

interface LinkProps extends TLink {
  /** If the menu is active */
  active: boolean;
  /** Slug for specific space details */
  slug?: string;
  /** Notification count */
  notification?: any;
  /** Reset notification count on clicking link */
  onResetNotification?: () => void;
  /** If the menu is in library or space settings menu mainly targeted for three column window */
  rightPanel?: boolean;
}
const Link = (props: LinkProps) => {
  const { title, link, icon, active, notification, onResetNotification, rightPanel } = props;

  const { tenant } = useSpace();
  const href = `/${tenant}/${link}`;

  const navigate = usePanelNavigation("right");
  const onNavigate = () => {
    if (onResetNotification) onResetNotification();
    if (rightPanel) navigate(href);
  };

  return (
    <button className={`${styles.link} ${active ? styles["link--active"] : ""} `} onClick={onNavigate}>
      <Anchor href={href}>
        <Icon icon={icon} size={20} color="#fd5109" />
        <h4>{title}</h4>
        {notification && +notification !== 0 ? <span className={styles.link__notification}>{notification}</span> : ""}
      </Anchor>
    </button>
  );
};

export default Link;
