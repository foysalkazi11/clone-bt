import React, { useEffect, useState } from "react";
import TippyTooltip from "library/tippy";
import {
  add,
  differenceInMinutes,
  differenceInSeconds,
  isWithinInterval,
  parseISO,
} from "date-fns";
import styles from "../Sidemenu.module.scss";
import { useMeetup } from "@av-meetup-react/contexts";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";

const MeetCountdown = () => {
  const { id, tenant } = useSpace();
  const { slug } = useRoom();
  const { service } = useMeetup();

  const [meetingTime, setMeetingTime] = useState<Date | null>(null);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // useEffect(() => {
  //   service
  //     ?.getNextUpcomingMeetingSchedule({
  //       tenantId: tenant,
  //       spaceId: id,
  //       roomId: slug,
  //     })
  //     .then((res) => {
  //       if (!res?.startTime) return;
  //       const meetingTime = parseISO(res.startTime);
  //       const currentTime = new Date();
  //       const fiveMinutesFromNow = add(currentTime, { minutes: 30 });

  //       const isUpcoming = isWithinInterval(meetingTime, {
  //         start: currentTime,
  //         end: fiveMinutesFromNow,
  //       });

  //       if (!isUpcoming) return;
  //       setMeetingTime(meetingTime);
  //     });
  // }, [id, service, slug, tenant]);

  useEffect(() => {
    if (!meetingTime) return;
    const interval = setInterval(() => {
      const currentTime = new Date();

      // Calculate the total difference in seconds
      const totalSeconds = differenceInSeconds(meetingTime, currentTime);

      // Calculate the difference in minutes
      const totalMinutes = differenceInMinutes(meetingTime, currentTime);

      // Calculate the remaining seconds after accounting for full minutes
      const remainingSeconds = totalSeconds - totalMinutes * 60;

      if (totalSeconds <= 0) {
        clearInterval(interval);
        setMeetingTime(null);
      }

      setMinutes(totalMinutes);
      setSeconds(remainingSeconds);
    }, 1000);
    // return () => {
    //   clearInterval(interval);
    // };
  }, [meetingTime]);

  if (!meetingTime) return;
  return (
    <span className={styles.countdown}>
      {minutes}:{seconds > 9 ? seconds : `0${seconds}`}
    </span>
  );
};

export default MeetCountdown;
