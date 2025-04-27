"use client";
import React, { useEffect, useState } from "react";

import styles from "./page.module.scss";
import imagePaths from "configs/images";
import TenantName from "app/[tenant]/@header/partials/TenantName";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faEllipsisVertical,
  faRecordVinyl,
} from "@fortawesome/pro-regular-svg-icons";
import { AVMeetup } from "@av-meetup-core/types";
import {
  faCircle,
  faClock,
  faEyeSlash,
  faHourglassEnd,
  faStopwatch,
} from "@fortawesome/pro-light-svg-icons";
import {
  faCirclePause,
  faCircleStop,
  faCirclePlay,
} from "@fortawesome/pro-solid-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";

import { format, differenceInSeconds, addSeconds } from "date-fns";
import useLocalStorage from "hooks/utils/useLocalStorage";
import { useMeetup } from "@av-meetup-react/contexts";
import Link from "next/link";
import UserMenu, {
  UserAvatarWithMenu,
} from "@atomic/organism/UserMenu/User.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";

interface HeaderProps {
  params: Params;
}

type TMeetupTimer = "TIMER" | "CLOCK" | "DURATION" | "NONE";
const MeetupHeader = ({ params, searchParams }: PageProps) => {
  const viewStatus = searchParams?.viewStatus || "";
  const { tenant } = params;
  const { id: userId } = useUser();
  const [meetupTimer, setMeetupTimer] = useLocalStorage<TMeetupTimer>(
    "meetupTimer",
    "DURATION",
  );
  const { meetupId, currentMeetups, userMeetupStatus, isMeetup } =
    useMeetupContext();
  const { currentMeetup } = currentMeetups;
  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  // const currentMeetup = React.useMemo(
  //   () => currentMeetups?.findMeetup(meetupId),
  //   [currentMeetups, meetupId],
  // );
  //console.log("running Meetups", currentMeetup);
  const timeStamp = currentMeetup?.session?.startedAt;
  const { clock, timer, duration, resetTimer, timerRunning, toggleTimer } =
    useTimeTracker(new Date(Number(timeStamp) || Date.now()));

  const timerMenu: TMenu[] = React.useMemo(() => {
    const menu = [
      {
        title: "Timer",
        icon: faStopwatch,
        isSelected: "TIMER" === meetupTimer,
        handler: () => setMeetupTimer("TIMER"),
      },
      {
        title: "Clock",
        icon: faClock,
        isSelected: "CLOCK" === meetupTimer,
        handler: () => setMeetupTimer("CLOCK"),
      },
      {
        title: "Duration",
        icon: faHourglassEnd,
        isSelected: "DURATION" === meetupTimer,
        handler: () => setMeetupTimer("DURATION"),
      },
      {
        title: "Hide",
        icon: faEyeSlash,
        isSelected: "NONE" === meetupTimer,
        handler: () => setMeetupTimer("NONE"),
      },
    ];
    return menu;
  }, [meetupTimer, setMeetupTimer]);

  const showTimer = React.useMemo(() => {
    switch (meetupTimer) {
      case "TIMER":
        return (
          <Timer
            timer={timer}
            resetTimer={resetTimer}
            timerRunning={timerRunning}
            toggleTimer={toggleTimer}
            // meetup={currentMeetup as AVMeetup}
            timerMenu={timerMenu}
          />
        );
      case "CLOCK":
        return (
          <Clock
            clock={clock}
            // meetup={currentMeetup as AVMeetup}
            timerMenu={timerMenu}
          />
        );
      case "DURATION":
        return (
          <Duration
            duration={duration}
            // meetup={currentMeetup as AVMeetup}
            timerMenu={timerMenu}
          />
        );

      default:
        return (
          <Timer
            resetTimer={resetTimer}
            timerRunning={timerRunning}
            toggleTimer={toggleTimer}
            timer={timer}
            timerMenu={timerMenu}
          />
        );
    }
  }, [
    clock,
    duration,
    meetupTimer,
    resetTimer,
    timer,
    timerMenu,
    timerRunning,
    toggleTimer,
  ]);

  React.useEffect(() => {
    if (!currentMeetup && isMeetup && meetupId) {
      currentMeetups?.getMeetupById(meetupId);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentMeetup, isMeetup, meetupId]);
  const isMd = useMediaQuery("md");
  const isSM = useMediaQuery("sm");

  return (
    <header className={`${styles.header}`}>
      {!userMeetupStatus.isPreviewed && (
        <div className={styles.header__wrapper}>
          <Link href={`/${tenant}`} className={styles.header__logo}>
            <img
              src={imagePaths.tenant.logo(tenant, true)}
              alt={`${tenant}`}
              width={48}
              height={48}
            />
            <TenantName />
          </Link>
        </div>
      )}
      {userMeetupStatus.isPreviewed && !isMd && (
        <div className={styles.header__wrapper}>
          <Link href={`/${tenant}`} className={styles.header__logo}>
            <img
              src={imagePaths.tenant.logo(tenant, true)}
              alt={`${tenant}`}
              width={48}
              height={48}
            />
            <TenantName />
          </Link>
        </div>
      )}

      {/* <UserMenu /> */}
      {viewStatus !== "past" && userMeetupStatus.isPreviewed && (
        <div className={`${styles.header__middle}`}>
          <div className={`${styles.headerMiddleInfo}`}>
            <div className="flex items-center justify-center">
              <Icon
                icon={faRecordVinyl}
                size={24}
                color="primary"
                className="mr-2"
              />
              <h2
                className={`${styles.headerMiddleInfo__title} `}
                style={{
                  maxWidth: isSM
                    ? meetupTimer === "NONE"
                      ? "12.5000rem"
                      : "9.3750rem"
                    : "100%",
                }}
              >
                {currentMeetup?.title}
              </h2>
            </div>
            {meetupTimer !== "NONE" && showTimer}
            {meetupTimer === "NONE" && (
              <Menu items={timerMenu} placement="bottom-end">
                <IconButton
                  size={24}
                  variant="primary"
                  icon={faEllipsisVertical}
                />
              </Menu>
            )}
          </div>
        </div>
      )}
      {!isMd && userId && <UserAvatarWithMenu />}
      {/* {!userMeetupStatus.isPreviewed && userId && <UserAvatarWithMenu />} */}

      {/* <Avatar
        size="2.1875rem"
        src={imagePaths.profile(tenant, userId, "avatar", true)}
        status={userId ? "online" : "offline"}
        isUser={!!userId}
        className="pointer"
      /> */}
    </header>
  );
};

const Timer = ({
  timerMenu,
  timer,
  resetTimer,
  timerRunning,
  toggleTimer,
}: {
  meetup?: AVMeetup;
  timerMenu: TMenu[];
  timer: string;
  timerRunning: boolean;
  resetTimer: () => void;
  toggleTimer: () => void;
}) => {
  return (
    <div className={`${styles.headerMiddleInfo__timerBox}`}>
      <span
        className={` ${styles["headerMiddleInfo__timerBox--durationWatchWidth"]}`}
      >
        {timer}
      </span>

      <IconButton
        size={24}
        iconSize={24}
        icon={faCircleStop}
        variant="primary"
        onClick={resetTimer}
      />

      {timerRunning ? (
        <IconButton
          size={24}
          iconSize={24}
          icon={faCirclePause}
          variant="primary"
          onClick={toggleTimer}
        />
      ) : (
        <IconButton
          size={24}
          iconSize={24}
          variant="primary"
          icon={faCirclePlay}
          onClick={toggleTimer}
        />
      )}

      <Menu items={timerMenu} placement="bottom-end">
        <IconButton size={24} variant="primary" icon={faEllipsisVertical} />
      </Menu>
    </div>
  );
};
const Clock = ({
  timerMenu,
  clock,
}: {
  meetup?: AVMeetup;
  timerMenu: TMenu[];
  clock: string;
}) => {
  return (
    <div className={`${styles.headerMiddleInfo__timerBox}`}>
      <span
        className={` ${styles["headerMiddleInfo__timerBox--durationClockWidth"]}`}
      >
        {clock}
      </span>

      <Menu items={timerMenu} placement="bottom-end">
        <IconButton size={24} variant="primary" icon={faEllipsisVertical} />
      </Menu>
    </div>
  );
};
const Duration = ({
  timerMenu,
  duration,
}: {
  meetup?: AVMeetup;
  timerMenu: TMenu[];
  duration: string;
}) => {
  return (
    <div
      className={`${styles.headerMiddleInfo__timerBox} ${styles["headerMiddleInfo__timerBox--durationContainerWidth"]}`}
    >
      <span
        className={` ${styles["headerMiddleInfo__timerBox--durationTimerWidth"]}`}
      >
        {duration}
      </span>

      <Menu items={timerMenu} placement="bottom-end">
        <IconButton size={24} variant="primary" icon={faEllipsisVertical} />
      </Menu>
    </div>
  );
};

export default MeetupHeader;
