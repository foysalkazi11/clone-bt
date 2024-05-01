import Icon from "@atomic/atoms/Icon/Icon.component";
import { TLink } from "data/menu";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import Anchor from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef } from "react";

import styles from "../Sidemenu.module.scss";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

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
  const dispatch = useSpaceDispatch();

  /** To check if navigation is triggered by clicking menu */
  const isTriggered = useRef(false);
  const pathname = usePathname();
  const isMobile = useMediaQuery("md");
  useEffect(() => {
    if (rightPanel && isTriggered.current && isMobile) {
      dispatch({
        type: "SET_SPACE_INFO",
        payload: {
          panel: {
            left: false,
            center: true,
            right: true,
          },
        },
      });
      isTriggered.current = false;
    }
  }, [dispatch, isMobile, rightPanel, pathname]);

  const onNavigate = () => {
    if (onResetNotification) onResetNotification();
    if (rightPanel && isMobile) isTriggered.current = true;
  };

  return (
    <button className={`${styles.menu__item} ${active ? styles["menu__item--active"] : ""} `} onClick={onNavigate}>
      <Anchor href={`/${tenant}/${link}`}>
        <div className={styles.menu__link}>
          <Icon icon={icon} size={20} color="#fd5109" />
          {title}
        </div>
        {notification && +notification !== 0 ? <span className={styles.menu__notification}>{notification}</span> : ""}
      </Anchor>
    </button>
  );
};

export default Link;
