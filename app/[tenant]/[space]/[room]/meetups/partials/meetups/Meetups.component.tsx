"use client";

import {
  faCalendarDays,
  faCircleChevronRight,
  faPlus,
  faSearch,
} from "@fortawesome/pro-regular-svg-icons";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./Meetups.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCirclePlay,
  faCalendarDays as faCalendarDaysLight,
  faCameraWeb,
  faCalendarDay,
} from "@fortawesome/pro-light-svg-icons";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { MeetupPanel } from "../../page";
import { useParams, useRouter } from "next/navigation";
import notification from "@atomic/atoms/Notification.component";
import { useMeetup } from "@av-meetup-react/contexts";
import { AVMeetup, AVMeetup as MeetupType } from "@av-meetup-core/types";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import PastMeetups from "./partials/past/PastMeetups.component";
import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import CurrentMeetups from "./partials/current/CurrentMeetups.component";
import { MeetupSubscriptionInput } from "@av-meetup-core/schemas";
import { MeetStatusEnum } from "@type/graphql";
import { calculateTimeDuration } from "utils/date/calculateTimeDuration";

type MeetupProps = {
  changePanel?: (panel: MeetupPanel, meetupId?: string) => void;
};
const Meetups = ({ changePanel = () => {} }: MeetupProps) => {
  const [toggler, setToggler] = useState(true);
  const { actions, service } = useMeetup();
  const [meetups, setMeetups] = useState<MeetupType[]>([]);
  const { space, room } = useParams();
  const isRoom = room !== "room";

  const menu: TMenu[] = useMemo(
    () => [
      {
        title: "Meetup Now",
        icon: faCirclePlay,
        handler: () => changePanel("createMeetupNow"),
      },
      {
        title: "Schedule",
        icon: faCalendarDaysLight,
        handler: () => changePanel("scheduleMeetup"),
      },
    ],
    [changePanel],
  );

  const handleGetMeetups = React.useCallback(async () => {
    if (service) {
      try {
        const response = await service.getMeetups({
          spaceId: space as string,
          type: [AVMeetupType.Meeting, AVMeetupType.ScheduledMeeting],
          roomId: isRoom ? (room as string) : "",
        });
        //AVMeetupType.DMMeet
        setMeetups(response);
      } catch (error: any) {
        notification(
          "error",
          error?.response?.data?.message || "Error getting  meetups",
        );
      }
    }
  }, [space, service, isRoom, room]);

  useEffect(() => {
    console.log({ meetups });
  }, [meetups]);

  const createMeetup = (meetup: AVMeetup) => {
    setMeetups((preMeetups) => [meetup, ...preMeetups]);
    console.log({ createMeetup: meetup });
  };
  const updateMeetup = (meetup: AVMeetup) => {
    setMeetups((preMeetups) =>
      preMeetups?.map((meet) =>
        meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
      ),
    );
    console.log({ updateMeetup: meetup });
  };
  const reminderMeetup = (meetup: AVMeetup) => {
    setMeetups((preMeetups) =>
      preMeetups?.map((meet) =>
        meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
      ),
    );
    console.log({ reminderMeetup: meetup });
  };

  const subScriptionVariablesScheduledMeeting: MeetupSubscriptionInput =
    useMemo(
      () => ({
        spaceId: space as string,
        roomId: isRoom ? (room as string) : "",
        type: AVMeetupType.ScheduledMeeting,
      }),
      [isRoom, room, space],
    );
  const subScriptionVariablesMeeting: MeetupSubscriptionInput = useMemo(
    () => ({
      spaceId: space as string,
      roomId: isRoom ? (room as string) : "",
      type: AVMeetupType.Meeting,
    }),
    [isRoom, room, space],
  );

  React.useEffect(() => {
    handleGetMeetups();
  }, [handleGetMeetups]);
  React.useEffect(() => {
    if (service) {
      service?.onMeetupCreated(createMeetup, {
        data: subScriptionVariablesMeeting,
      });
      service?.onMeetupCreated(createMeetup, {
        data: subScriptionVariablesScheduledMeeting,
      });
      service?.onMeetupUpdated(updateMeetup, {
        data: subScriptionVariablesMeeting,
      });
      service?.onMeetupUpdated(updateMeetup, {
        data: subScriptionVariablesScheduledMeeting,
      });
      service?.onMeetupReminder(reminderMeetup, {
        data: subScriptionVariablesScheduledMeeting,
      });
    }
  }, [
    service,
    subScriptionVariablesScheduledMeeting,
    subScriptionVariablesMeeting,
  ]);

  return (
    <div className={styles.meetups}>
      <Actionbar title="Meetups">
        <div className={styles.meetupActionButtons}>
          {!toggler && <IconButton variant="outline" icon={faSearch} />}
          <Menu items={menu}>
            <IconButton variant="outline" icon={faPlus} />
          </Menu>

          {/* <IconButton variant="outline" icon={faCalendarDays} /> */}
        </div>
      </Actionbar>
      <div className={styles.meetups__content}>
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Scheduled"
          rightToggleHeading="Past"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
        <div className={styles.meetups__items}>
          {toggler ? (
            meetups?.map((meetup) => {
              return (
                <SingleMeetup
                  key={meetup.id}
                  meetup={meetup}
                  changePanel={changePanel}
                />
              );
            })
          ) : (
            <PastMeetups />
          )}
        </div>
      </div>
    </div>
  );
};

// <CurrentMeetups />

//  meetups?.map((meetup) => {
//               return (
//                 <SingleMeetup
//                   key={meetup.id}
//                   meetup={meetup}
//                   changePanel={changePanel}
//                 />
//               );
//             })

const meetIcon = (meetupType: AVMeetupType) => {
  let icon = faCirclePlay;
  switch (meetupType) {
    case AVMeetupType.DMMeet:
      icon = faCameraWeb;
      break;
    case "Scheduled Meeting" as AVMeetupType:
      icon = faCalendarDay;
      break;

    default:
      break;
  }
  return icon;
};

type MeetUpStatusProps = React.ComponentPropsWithoutRef<"span"> & {
  type: AVMeetupType;
  status: AVMeetupModeStatus;
  showUnderParticipants?: boolean;
};
export const MeetUpStatus = ({
  status,
  type,
  showUnderParticipants = false,
  ...rest
}: MeetUpStatusProps): React.ReactNode => {
  // const [duration, setDuration] = React.useState(
  //   calculateTimeDuration(meetInfo.startedTime, ""),
  // );

  // React.useEffect(() => {
  //   if (
  //     meetInfo.meetStatus === MeetStatusEnum.Started &&
  //     meetInfo.startedTime
  //   ) {
  //     const intervalId = setInterval(() => {
  //       const duration = calculateTimeDuration(meetInfo?.startedTime || "", "");
  //       setDuration(duration);
  //     }, 60000); // Update every minute

  //     // Cleanup function to clear the interval on unmount
  //     return () => clearInterval(intervalId);
  //   }
  // }, [meetInfo.startedTime, meetInfo.meetStatus]);

  // if (!meetInfo) return "";
  // if (type === ) {

  // }
  let text = "";
  // switch (meetInfo.meetStatus) {
  //   case MeetStatusEnum.Created:
  //     text = "Today, Now";
  //     break;
  //   case MeetStatusEnum.Started:
  //     text = `Today, Now ${duration ? `(${duration})` : ""}`;
  //     break;
  //   case MeetStatusEnum.Closed:
  //     text = calculateTimeDuration(meetInfo.createdAt, meetInfo.meetNowEndTime);
  //     break;
  //   // case MeetStatusEnum.COMPLETED:
  //   //   status = "Completed";
  //   default:
  //     text = "Not Started";
  //     break;
  // }

  return (
    <span className={styles.post__participants__status} {...rest}>
      {showUnderParticipants ? `(${text})` : text}
    </span>
  );
};

type SingleMeetupProps = MeetupProps & { meetup: MeetupType };

const SingleMeetup = ({ meetup }: SingleMeetupProps) => {
  const { room, space } = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = room !== "room";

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

  return (
    <div className={styles.meetup}>
      <h3>{meetup?.title}</h3>
      <p>{meetup?.description || ""}</p>
      <span>
        {" "}
        <Icon icon={meetIcon(meetup.type)} color="primary" />{" "}
        {meetup?.type === ("Scheduled Meeting" as AVMeetupType) &&
        meetup?.status === AVMeetupModeStatus.Created
          ? formatDateRange(
              meetup.startTime?.toString() as string,
              meetup.endTime?.toString() as string,
              meetup.duration as number,
            )
          : "Now, Today"}{" "}
      </span>
      {meetup?.type === ("Scheduled Meeting" as AVMeetupType) &&
      meetup?.status === AVMeetupModeStatus.Created ? null : (
        <MeetupButton
          className="mt-10"
          onClick={() =>
            handleRedirectMirrorPage(meetup?.id || "", meetup?.spaceId)
          }
        />
      )}
    </div>
  );
};

type MeetupButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  butText?: string;
};

function formatDateRange(
  startTime: string,
  endTime?: string,
  duration: number = 120,
): string {
  // Parse the start time
  const start = new Date(startTime);
  // Calculate end time based on duration if endTime is not provided
  const end = endTime
    ? new Date(endTime)
    : new Date(start.getTime() + duration * 60000);

  // Format options for date and time
  const dateOptions: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "long",
  };
  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };

  // Format start and end times
  const startDate = start.toLocaleDateString("en-US", dateOptions);
  const startTimeFormatted = start.toLocaleTimeString("en-US", timeOptions);
  const endTimeFormatted = end.toLocaleTimeString("en-US", timeOptions);

  return `${startDate} ${startTimeFormatted}-${endTimeFormatted}`;
}

// Example usage:
//console.log(formatDateRange()); // Outputs: "Nov 14, 2024, Thursday 4:44 PM-6:44 PM"

// export const MeetupButton = ({
//   butText = "Join Now",
//   ...props
// }: MeetupButtonProps) => {
//   return (
//     <button {...props} className={styles.meetupButton}>
//       {butText}
//       <Icon icon={faCircleChevronRight} size={20} />
//     </button>
//   );
// };

export default Meetups;
