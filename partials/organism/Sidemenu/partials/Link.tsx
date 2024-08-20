"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { TLink } from "data/menu";
import { useSpace } from "context/Space.context";
import React, { useEffect, useState } from "react";

import styles from "../Sidemenu.module.scss";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";
import { useTenant } from "context/Tenant.context";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import Options from "@atomic/molecules/Options.component";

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

  /** If the menu is in library or space settings menu mainly targeted for three column window */
  isShelf?: boolean;
  /** Size of icon if not provided the apply default value */
  size?: number;
}
const Link = (props: LinkProps) => {
  const {
    title,
    link,
    icon,
    active,
    notification,
    isShelf,
    onResetNotification = () => {},
    size = 20,
  } = props;

  return (
    <Anchor
      panel="right"
      href={link}
      className={`${styles.link} ${active ? styles["link--active"] : ""} `}
      onClick={onResetNotification}
    >
      {typeof icon === "string" ? (
        <Icon className={styles.link__icon} size={size}>
          {icon}
        </Icon>
      ) : (
        <Icon
          className={styles.link__icon}
          icon={icon}
          size={size}
          // color="#fd5109"
        />
      )}

      <h4>{title}</h4>
      {notification && +notification !== 0 ? (
        <span className={styles.link__notification}>{notification}</span>
      ) : (
        ""
      )}
    </Anchor>
  );
};

export default Link;

const LinkSkeleton = () => {
  return (
    <div className={styles.linkSkeleton}>
      <Skeleton width={20} height={20} className={styles.linkSkeleton__icon} />
      <div className={styles.linkSkeleton__content}>
        <Skeleton line={1} width={"75%"} />
      </div>
    </div>
  );
};

Link.Skeleton = LinkSkeleton;
