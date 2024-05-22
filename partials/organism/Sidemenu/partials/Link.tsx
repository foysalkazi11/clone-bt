"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { TLink } from "data/menu";
import { useSpace } from "hooks/useSpace";
import React from "react";

import styles from "../Sidemenu.module.scss";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";
import { useTenant } from "context/Tenant.context";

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
  const { title, link, icon, active, notification, onResetNotification = () => {}, rightPanel } = props;

  const { id } = useTenant();
  const href = `/${id}/${link}`;

  return (
    <Anchor
      panel="right"
      href={href}
      className={`${styles.link} ${active ? styles["link--active"] : ""} `}
      onClick={onResetNotification}
    >
      <Icon icon={icon} size={20} color="#fd5109" />
      <h4>{title}</h4>
      {notification && +notification !== 0 ? <span className={styles.link__notification}>{notification}</span> : ""}
    </Anchor>
  );
};

export default Link;
