"use client";

import {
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
  faCalendarDays,
  faEllipsisV,
  faPenToSquare,
  faTrash,
  faCalendarClock,
  faCopy,
  faCalendarLinesPen,
  faPenRuler,
  faCalendarCircleMinus,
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
import { useMeetupContext } from "context/Meetup.context";
import { addMinutes, format } from "date-fns";
import { useToRemoveMeetupAndStream } from "hooks/api/meetup/useToCreateNewMeetup";
import { fa } from "intl-tel-input/i18n";

type MeetupProps = {
  changePanel?: (panel: MeetupPanel, meetupId?: string) => void;
  updateEditMeetupId: (meetupId: string) => void;
};
const Meetups = ({
  changePanel = () => {},
  updateEditMeetupId = () => {},
}: MeetupProps) => {
  const [toggler, setToggler] = useState(true);

  const { currentMeetups } = useMeetupContext();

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

  return (
    <>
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
      </div>
      <div className={styles.meetups__items}>
        <div className={styles.meetups__items__messagesContainer}>
          {toggler ? (
            currentMeetups?.meetups?.map((meetup) => {
              return (
                meetup?.status !== AVMeetupModeStatus.Closed && (
                  <SingleMeetup
                    key={meetup.id}
                    meetup={meetup}
                    changePanel={changePanel}
                    updateEditMeetupId={updateEditMeetupId}
                  />
                )
              );
            })
          ) : (
            <PastMeetups />
          )}
        </div>
      </div>
    </>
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
    case AVMeetupType.ScheduledMeeting:
      icon = faCalendarClock;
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

const SingleMeetup = ({
  meetup,
  updateEditMeetupId = () => {},
  changePanel = () => {},
}: SingleMeetupProps) => {
  const { room, space } = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = room !== "room";
  const handleRemoveMeetup = useToRemoveMeetupAndStream();

  const menu: TMenu[] = useMemo(() => {
    let menuArray: TMenu[] = [];
    menuArray = [
      {
        title: "Edit",
        icon: faCalendarLinesPen,
        handler: () => {
          updateEditMeetupId(meetup?.id || "");
          if (meetup.type === AVMeetupType.Meeting) {
            changePanel("createMeetupNow");
          }
          if (meetup.type === AVMeetupType.ScheduledMeeting) {
            changePanel("scheduleMeetup");
          }
        },
      },

      {
        title: "Delete",
        icon: faCalendarCircleMinus,
        handler: () => {
          handleRemoveMeetup((meetup?.id as string) || "");
        },
      },
      {
        title: "Copy Link",
        icon: faCopy,
        handler: () => {
          const meetupLink =
            window.location.origin +
            window.location.pathname +
            `/${meetup.id}/stream`;
          navigator.clipboard
            .writeText(meetupLink)
            .then(() => {})
            .catch(() => {});
        },
      },
    ];
    //http://localhost:3000/blending/kazi's-space/meetups/67604c64e81dd966d2b397d5/stream
    if (meetup.type === AVMeetupType.ScheduledMeeting) {
      menuArray.push({
        title: "Setup",
        icon: faPenRuler,
        // handler: () => {
        //   handleRemoveMeetup((meetup?.id as string) || "");
        // },
      });
    }

    return menuArray;
  }, [
    changePanel,
    handleRemoveMeetup,
    meetup?.id,
    meetup.type,
    updateEditMeetupId,
  ]);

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
      <div className="flex ai-center jc-between">
        <h3 className={styles.meetup__title}>{meetup?.title}</h3>
        <Menu items={menu} placement="bottom-start">
          <IconButton size={32} icon={faEllipsisV} />
        </Menu>
      </div>

      <p>{meetup?.description || ""}</p>
      <span>
        {" "}
        <Icon size={16} icon={meetIcon(meetup.type)} color="primary" />{" "}
        {meetup?.type === AVMeetupType.ScheduledMeeting
          ? meetup?.session
            ? "Now Today"
            : formatEventTime(
                meetup.startTime?.toString() as string,
                meetup.endTime?.toString() as string,
                meetup.duration as number,
              )
          : "Now, Today"}{" "}
      </span>
      {meetup?.type === AVMeetupType.ScheduledMeeting ? (
        meetup?.session ? (
          <MeetupButton
            className="mt-10"
            onClick={() =>
              handleRedirectMirrorPage(meetup?.id || "", meetup?.spaceId)
            }
          />
        ) : null
      ) : (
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

function formatEventTime(
  startTime: string,
  endTime: string = "",
  duration = 0,
) {
  const startDate = new Date(startTime);
  const endDate = new Date(endTime);

  // Format the time range and date
  const formattedStartTime = format(startDate, "h:mma");
  const formattedEndTime = format(addMinutes(startDate, duration), "h:mma");
  const formattedDate = format(startDate, "EEEE, MMM d, yyyy");

  // Combine into the desired output format
  return `${formattedStartTime} - ${formattedEndTime}, ${formattedDate}`;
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
