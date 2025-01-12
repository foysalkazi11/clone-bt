"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { TLink } from "data/menu";
import { useSpace } from "context/Space.context";
import React, { useEffect, useMemo, useState } from "react";

import styles from "../Sidemenu.module.scss";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { faInfoCircle, faLock } from "@fortawesome/pro-solid-svg-icons";
import TippyTooltip from "library/tippy";
import {
  differenceInMinutes,
  differenceInSeconds,
  formatDistanceToNow,
  isPast,
  parseISO,
} from "date-fns";
import { difference } from "lodash";

interface LinkProps extends TLink {
  /** If the menu is active */
  active: boolean;
  /** Slug for specific space details */
  slug?: string;
  /** Notification count */
  notification?: any;
  /** Handler on clicking link */
  onClick?: () => void;
  /** If the menu is in library or space settings menu mainly targeted for three column window */
  rightPanel?: boolean;

  /** If the menu is in library or space settings menu mainly targeted for three column window */
  isShelf?: boolean;
  /** Size of icon if not provided the apply default value */
  size?: number;
  description?: string;
  isPrivate?: boolean;
}
const Link = (props: LinkProps) => {
  const {
    title,
    link,
    icon,
    active,
    notification,
    isShelf,
    description,
    onClick = () => {},
    size = 20,
    isPrivate,
  } = props;

  return (
    <Anchor
      panel="right"
      href={link}
      className={`${styles.link} ${active ? styles["link--active"] : ""} `}
      onClick={onClick}
    >
      <Icon className={styles.link__icon} icon={icon} size={size} />
      <h4>
        {title} {isPrivate && <Icon icon={faLock} size={12} className="ml-5" />}
      </h4>
      {notification && +notification !== 0 ? (
        <span className={styles.link__notification}>{notification}</span>
      ) : null}
      {title === "Meetups" && <Countdown />}
    </Anchor>
  );
};

export default Link;

const LinkSkeleton = () => {
  return (
    <div className={styles.linkSkeleton}>
      <Skeleton width={25} height={25} className={styles.linkSkeleton__icon} />
      <div className={styles.linkSkeleton__content}>
        <Skeleton height={25} width={"100%"} />
      </div>
    </div>
  );
};

const scheduleTime = "2025-01-11T18:30:00.000Z";
const Countdown = () => {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const meetingTime = parseISO(scheduleTime);
      const currentTime = new Date();

      // Calculate the total difference in seconds
      const totalSeconds = differenceInSeconds(meetingTime, currentTime);

      // Calculate the difference in minutes
      const totalMinutes = differenceInMinutes(meetingTime, currentTime);

      // Calculate the remaining seconds after accounting for full minutes
      const remainingSeconds = totalSeconds - totalMinutes * 60;

      setMinutes(totalMinutes);
      setSeconds(remainingSeconds);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  if (isPast(parseISO(scheduleTime))) return;
  return (
    <span className={styles.countdown}>
      {minutes}:{seconds > 9 ? seconds : `0${seconds}`}
    </span>
  );
};

Link.Skeleton = LinkSkeleton;
