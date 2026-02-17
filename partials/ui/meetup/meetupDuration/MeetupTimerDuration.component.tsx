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
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import { parseMeetupStartTime } from "utils/date/parseMeetupStartTime";
import React from "react";
import IconButton from "../../button/icon/IconButton.component";
import Menu, { TMenu } from "../../button/menu/Menu.component";
import styles from "./MeetupDuration.module.scss";

export type TMeetupTimer = "TIMER" | "CLOCK" | "DURATION" | "NONE";
type TimerDurationProps = {
  timeStamp: string | Date | undefined;
  meetupTimer: TMeetupTimer;
  setMeetupTimer: (
    value: TMeetupTimer | ((val: TMeetupTimer) => TMeetupTimer),
  ) => void;
};
const MeetupTimerDuration = ({
  timeStamp,
  meetupTimer,
  setMeetupTimer,
}: TimerDurationProps) => {
  const { clock, timer, duration, resetTimer, timerRunning, toggleTimer } =
    useTimeTracker(parseMeetupStartTime(timeStamp));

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

  return (
    <>
      {meetupTimer !== "NONE" && showTimer}
      {meetupTimer === "NONE" && (
        <Menu items={timerMenu} placement="bottom-end">
          <IconButton size={24} variant="primary" icon={faEllipsisVertical} />
        </Menu>
      )}
    </>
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

export default MeetupTimerDuration;
