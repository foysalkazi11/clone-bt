"use client";

import { faPlus, faSearch } from "@fortawesome/pro-regular-svg-icons";
import React, { useContext, useEffect, useMemo, useState } from "react";
import styles from "./Meetups.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCirclePlay,
  faCalendarDays as faCalendarDaysLight,
  faCameraWeb,
  faEllipsisV,
  faCalendarClock,
  faCopy,
  faCalendarLinesPen,
  faPenRuler,
  faCalendarCircleMinus,
  faEye,
} from "@fortawesome/pro-light-svg-icons";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { MeetupPanel } from "../../page";
import { useParams, useRouter } from "next/navigation";
import {
  AVMeetup,
  AVMeetupSession,
  CreateMeetupInput,
  CreatePermaLinkDto,
  AVMeetup as MeetupType,
} from "@av-meetup-core/types";
import useNavigation from "hooks/useNavigation";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import PastMeetups from "./partials/past/PastMeetups.component";
import { AVMeetupModeStatus, AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import { useToRemoveMeetupAndStream } from "hooks/api/meetup/useToCreateNewMeetup";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import { MeetupJoinStatusComponent, RecurringMeetupDate } from "@av-meetup-react/components";
import { useUser } from "../../../../../../../context/Auth.context";
import { faLink } from "@fortawesome/pro-solid-svg-icons";
import { gql, useMutation } from "@apollo/client";
import useAuth from "hooks/api/useAuth";
import { CREATE_PERMALINK_MEETUP } from "@av-meetup-core/schemas/mutations/create-permalink-meetup.graphql";
import { MeetupService } from "@av-meetup-core/services";
import { MeetupNowInvitesType } from "data/spaces";
import { z } from "zod";
import { meetingJoinStatus } from "../scheduleMeetup/partials/sentInvitationList/table/TableColumns";
import { useTenant } from "context/Tenant.context";
import { useMeetupService } from "@av-meetup-react/contexts";

type MeetupProps = {
  changePanel?: (panel: MeetupPanel, meetupId?: string) => void;
  updateEditMeetupId: (meetupId: string) => void;
};
const meetupDetailsSchema = z.object({
  meetupName: z.string().trim().min(1, { message: "Meetup name required" }),
  description: z.string().nullable(),
  invites: z.nativeEnum(MeetupNowInvitesType),
  // participants: z.array(UserProfile),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;

const Meetups = ({
  changePanel = () => { },
  updateEditMeetupId = () => { },
}: MeetupProps) => {
  const [toggler, setToggler] = useState(true);
  const { currentMeetups } = useMeetupContext();
  const { room, meetup, space } = useParams();
  const [permalink, setPermalink] = useState<AVMeetup | undefined>();
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  const meetupService = useMeetupService()
  const createPermalink = async (value: TMeetupDetails) => {
    try {
      const isRoom = room !== "room";
      const dataToSend: CreatePermaLinkDto = {
        spaceId: (space as string) || "",
        roomId: isRoom ? (room as string) : "",
      };
      const result = await meetupService?.getOrCreatePermanentMeeting(dataToSend);
      setPermalink(result);
    } catch (error) {
      console.error("Failed to create permalink:", error);
    }
  }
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
      {
        title: "Permalink",
        icon: faLink,
        handler: () => {
          createPermalink({
            meetupName: "Default Meetup", // Provide a default value
            description: null,
            invites: MeetupNowInvitesType.Everyone,
          });
        },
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
            <>
              {currentMeetups?.loading ? (
                <MeetupSkeleton />
              ) : (
                [...(currentMeetups?.meetups || [])].reverse().map((meetup) => {
                  return (
                    meetup?.status !== AVMeetupModeStatus.Closed &&
                    meetup.type !== AVMeetupType.DMMeet &&
                    meetup.spaceId === space && (
                      <SingleMeetup
                        key={meetup.id}
                        meetup={meetup}
                        changePanel={changePanel}
                        updateEditMeetupId={updateEditMeetupId}
                      />
                    )
                  );
                })
              )}
            </>
          ) : (
            <PastMeetups changePanel={changePanel} />
          )}
        </div>
      </div>
    </>
  );
};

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
  updateEditMeetupId = () => { },
  changePanel = () => { },
}: SingleMeetupProps) => {
  const { room, space } = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = room !== "room";
  const handleRemoveMeetup = useToRemoveMeetupAndStream();
  const { updateUserMeetupStatus } = useMeetupContext();
  const user = useUser();

  // const duration = "";
  const { clock, timer, duration, resetTimer, timerRunning, toggleTimer } =
    useTimeTracker(
      new Date(Number(meetup?.session?.startedAt) || Number(meetup?.startTime)),
    );

  const handleScheduleMeetingSetup = React.useCallback(() => {
    updateUserMeetupStatus({ isPreviewed: true, isJoined: true });
    const meetupLink =
      window.location.origin +
      window.location.pathname +
      `/${meetup.id}/stream`;
    router.push(meetupLink);
  }, [meetup.id, router, updateUserMeetupStatus]);

  const showMeetingDetailsView = React.useCallback(
    (meetupId: string) => {
      updateEditMeetupId(meetupId);
      changePanel("scheduleMeetupDetailsView");
    },
    [changePanel, updateEditMeetupId],
  );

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
            .then(() => { })
            .catch(() => { });
        },
      },
    ];
    //http://localhost:3000/blending/kazi's-space/meetups/67604c64e81dd966d2b397d5/stream
    if (meetup.type === AVMeetupType.ScheduledMeeting) {
      menuArray.push({
        title: "View",
        icon: faEye,
        handler: () => showMeetingDetailsView((meetup?.id as string) || ""),
      });
      menuArray.push({
        title: "Setup",
        icon: faPenRuler,
        handler: handleScheduleMeetingSetup,
      });
    }

    return menuArray;
  }, [
    changePanel,
    handleRemoveMeetup,
    handleScheduleMeetingSetup,
    meetup.id,
    meetup.type,
    showMeetingDetailsView,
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

  const showMeetingDetailsViewPanel = (
    meetingType: AVMeetupType,
    meetupId: string,
  ) => {
    if (meetingType === AVMeetupType.ScheduledMeeting) {
      updateEditMeetupId(meetupId);
      changePanel("scheduleMeetupDetailsView");
    }
  };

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
      let sessionStatus: string | JSX.Element = "";

      if (meetingType === AVMeetupType.ScheduledMeeting) {
        if (session && session?.startedAt) {
          sessionStatus = duration;
        } else if (session && !session.startedAt) {
          sessionStatus = meetEvent ? `${meetEvent?.duration}` : "";
        } 
        else (session && meetup.recurrence && !session.startedAt)
          sessionStatus = meetEvent ? (
            <span>
              {meetEvent?.duration} <RecurringMeetupDate meetup={meetup} />
              {/* , {meetEvent?.time} */}
            </span>
          ) : (
            ""
          );
        //  else {
        //   sessionStatus = meetEvent
        //     ? `${meetEvent?.duration} , ${meetEvent?.time}`
        //     : "";
        // }
      } else {
        sessionStatus = session?.startedAt ? duration : "Now Today";
      }

      return sessionStatus;
    },
    [duration, meetEvent, meetup] // Dependency array
  );

  return (
    <div className={styles.meetup}>
      <div className="flex items-center justify-between">
        <h3
          className={`${styles.meetup__title} ${meetup?.type === AVMeetupType.ScheduledMeeting ? "pointer" : ""}`}
          onClick={() =>
            showMeetingDetailsViewPanel(meetup?.type, meetup?.id || "")
          }
        >
          {meetup?.title}
        </h3>
        <div className="flex items-center gap-2">
          {meetup.type === AVMeetupType.ScheduledMeeting && (
            <MeetupJoinStatusComponent
              participants={meetup?.participants}
              userId={user.id}
              email={user.email}
              style={{ color: "blue" }}
            >
              {(status) => {
                const { icon, color } = meetingJoinStatus(status);
                return <Icon icon={icon} size={18} color={color} />;
              }}
            </MeetupJoinStatusComponent>
          )}
          <Menu items={menu} placement="bottom-start">
            <IconButton size={32} icon={faEllipsisV} />
          </Menu>
        </div>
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

type MeetupButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  butText?: string;
};

export const MeetupSkeleton = () => {
  return [...new Array(3)].map((_, index) => (
    <div key={index} className={styles.postSkeleton}>
      <div className={styles.postSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"100%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
    </div>
  ));
};

export default Meetups;
