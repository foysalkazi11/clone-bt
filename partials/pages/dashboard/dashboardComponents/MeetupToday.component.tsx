import AccordionGeneral from "@atomic/atoms/Accordion/AccordionGeneral.Component";
import { useMeetupContext } from "context/Meetup.context";
import { useParams, useRouter } from "next/navigation";
import { AccordionHeader } from "../Dashboard";
import styles from "../dashboard.module.scss";
import { AVMeetup, AVMeetupSession } from "@av-meetup-core/types";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import { AVMeetupType } from "@av-meetup-core/enums";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import useNavigation from "hooks/useNavigation";
import React, { useState } from "react";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import { faCalendarDay } from "@fortawesome/pro-light-svg-icons";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import {
  isMeetupToday,
  meetIcon,
  meetsDisplayCriteria,
} from "utils/meetup/meetupFilter";
import { useMeetup } from "@av-meetup-react/contexts";
import { useChangeMeetupPermalinkTitle } from "hooks/interface/meet/useChangeMeetupPermalinkTitle";

const MeetupsToday = () => {
  const { currentMeetups } = useMeetupContext();
  const { space } = useParams();
  const { service } = useMeetup();
  const todayMeetups = currentMeetups.meetups;

  const todayMeetupsLoading = currentMeetups.loading;
  // const todayMeetups = service?.getTodayMeetups()
  // const [todayMeetupsLoading, setTodayMeetupsLoading] = useState(false);
  // const [todayMeetups, setTodayMeetups] = useState<AVMeetup[]>([]);

  // const handleGetTodayMeetupsMeetups = React.useCallback(async () => {
  //   if (service) {
  //     try {
  //       setTodayMeetupsLoading(true);
  //       const response = await service.getTodayMeetups();
  //       setTodayMeetups(response);
  //       setTodayMeetupsLoading(false);
  //     } catch (error: any) {
  //       console.log(error);
  //       setTodayMeetupsLoading(false);
  //     }
  //   }
  // }, [service]);

  // React.useEffect(() => {
  //   handleGetTodayMeetupsMeetups();
  // }, [handleGetTodayMeetupsMeetups]);

  return (
    <AccordionGeneral
      customHeader={(expanded, setExpanded) => (
        <AccordionHeader
          icon={faCalendarDay}
          label="Meetups today"
          expanded={expanded}
          setExpanded={setExpanded}
        />
      )}
      expandByDefault
    >
      <div className={styles.meetups__items}>
        <div className={styles.meetups__items__messagesContainer}>
          {
            <>
              {todayMeetupsLoading ? (
                <MeetupSkeleton />
              ) : (
                [...(todayMeetups || [])]
                  .reverse()
                  //.filter(isMeetupToday)
                  .map((meetup) => {
                    return (
                      meetsDisplayCriteria(meetup, space) && (
                        <SingleMeetup
                          key={meetup.id}
                          meetup={meetup}
                          // changePanel={changePanel}
                          // updateEditMeetupId={updateEditMeetupId}
                        />
                      )
                    );
                  })
              )}
            </>
          }
        </div>
      </div>
    </AccordionGeneral>
  );
};

export default MeetupsToday;

type SingleMeetupProps = {
  meetup: AVMeetup;
  // changePanel: (panel: MeetupPanel, meetupId?: string) => void;
  // updateEditMeetupId: (meetupId: string) => void;
};
const SingleMeetup = ({ meetup }: SingleMeetupProps) => {
  // const duration = "";
  const { room, space } = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = room !== "room";
  const { duration } = useTimeTracker(
    new Date(Number(meetup?.session?.startedAt) || Number(meetup?.startTime)),
  );
  const changePermalinkMeetName = useChangeMeetupPermalinkTitle();

  const handleRedirectMirrorPage = React.useCallback(
    (mirrorId: string, spaceId: string) => {
      const mirrorRoute = toSpace(
        {
          space: spaceId || (space as string),
          page: "meetups",
          extension: ["mirror", mirrorId],
        },
        isRoom,
      );
      router.push(mirrorRoute);
    },
    [space, router, isRoom, toSpace],
  );

  const meetEvent = React.useMemo(
    () =>
      formatEventTime(
        meetup.startTime?.toString() as string,
        meetup.endTime?.toString() as string,
        meetup.duration as number,
        meetup.durationUnit as string,
      ),
    [meetup.startTime, meetup.endTime, meetup.duration, meetup.durationUnit],
  );

  const meetupStatus = React.useCallback(
    (meetingType: AVMeetupType, session: AVMeetupSession) => {
      let sessionStatus = "";
      if (meetingType === AVMeetupType.ScheduledMeeting) {
        if (session && session?.startedAt) {
          sessionStatus = duration;
        } else if (session && !session?.startedAt) {
          sessionStatus = meetEvent ? `${meetEvent?.duration} ` : "";
        } else {
          sessionStatus = meetEvent
            ? `${meetEvent?.duration} , ${meetEvent?.time}`
            : "";
        }
      } else {
        sessionStatus = session?.startedAt ? duration : "Now Today";
      }

      return sessionStatus;
    },
    [duration, meetEvent],
  );

  return (
    <div className={styles.meetup}>
      <div className="flex items-center justify-between">
        <h3 className={`${styles.meetup__title} `}>
          {meetup?.type === AVMeetupType.Permalink
            ? changePermalinkMeetName(meetup?.title || "")
            : meetup?.title}
        </h3>
      </div>

      <p>{meetup?.description || ""}</p>
      <span>
        {" "}
        <Icon size={16} icon={meetIcon(meetup.type)} color="primary" />{" "}
        {meetupStatus(meetup?.type, meetup?.session as AVMeetupSession)}{" "}
      </span>

      {meetup?.type === AVMeetupType.ScheduledMeeting ? (
        meetup?.session ? (
          <MeetupButton
            className="mt-2"
            onClick={() =>
              handleRedirectMirrorPage(meetup?.id || "", meetup?.spaceId)
            }
          />
        ) : null
      ) : (
        <MeetupButton
          className="mt-2"
          onClick={() =>
            handleRedirectMirrorPage(meetup?.id || "", meetup?.spaceId)
          }
        />
      )}
    </div>
  );
};

const MeetupSkeleton = () => {
  return (
    <div className="w-full py-4 flex flex-col gap-6">
      {[...new Array(2)].map((_, index) => (
        <div key={index} className="flex flex-col gap-2">
          <Skeleton line={1} width={"50%"} />
          <Skeleton line={1} width={"100%"} />
          <Skeleton line={1} width={"75%"} />
        </div>
      ))}
    </div>
  );
};
