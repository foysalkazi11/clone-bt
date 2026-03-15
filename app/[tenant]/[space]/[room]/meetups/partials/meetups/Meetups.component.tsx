"use client";

import { faPlus, faSearch } from "@fortawesome/pro-regular-svg-icons";
import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Meetups.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleCard from "@atomic/ui/button/tab/toggleCard.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCirclePlay,
  faCalendarDays as faCalendarDaysLight,
  faEllipsisV,
  faCopy,
  faCalendarLinesPen,
  faPenRuler,
  faCalendarCircleMinus,
  faEye,
  faLinkSimple,
} from "@fortawesome/pro-light-svg-icons";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
import { MeetupPanel } from "../../page";
import { useParams, useRouter } from "next/navigation";
import {
  AVMeetup,
  AVMeetupSession,
  CreatePermaLinkDto,
  AVMeetup as MeetupType,
} from "@av-meetup-core/types";
import useNavigation from "hooks/useNavigation";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import PastMeetups from "./partials/past/PastMeetups.component";
import {
  AVMeetupModeStatus,
  AVMeetupType,
  MeetupSessionStateEnum,
} from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import {
  useToCreateNewMeetupForStream,
  useToRemoveMeetupAndStream,
} from "hooks/api/meetup/useToCreateNewMeetup";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import useTimeTracker from "hooks/interface/meet/useTimeTracker";
import { parseMeetupStartTime } from "utils/date/parseMeetupStartTime";
import {
  MeetupJoinStatusComponent,
  RecurringMeetupDate,
} from "@av-meetup-react/components";
import { useUser } from "../../../../../../../context/Auth.context";
import { meetingJoinStatus } from "../scheduleMeetup/partials/sentInvitationList/table/TableColumns";
import { useMeetupService } from "@av-meetup-react/contexts";
import copyToClipboard from "utils/string/copyToClipboard";
import notification, {
  notificationDismiss,
  notificationLoading,
} from "library/notification";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { meetIcon, meetsDisplayCriteria } from "utils/meetup/meetupFilter";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import {
  MeetForStreamInput,
  MeetStatusEnum,
  MeetupTypeEnum,
  MeetUsersTypeEnum,
  RoleAccessEnum,
} from "@type/graphql";
import { useChangeMeetupPermalinkTitle } from "hooks/interface/meet/useChangeMeetupPermalinkTitle";

type MeetupProps = {
  changePanel?: (panel: MeetupPanel, meetupId?: string) => void;
  updateEditMeetupId: (meetupId: string) => void;
};

const Meetups = ({
  changePanel = () => {},
  updateEditMeetupId = () => {},
}: MeetupProps) => {
  const [toggler, setToggler] = useState(true);
  const { currentMeetups, lastMeetupRef, pastMeetups } = useMeetupContext();
  const { room, meetup, space } = useParams();
  const roomId = room !== "room" ? (room as string) : "";
  const [permalink, setPermalink] = useState<AVMeetup | undefined>();
  // const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  const meetupService = useMeetupService();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const { currentLibraryAccess } = useUserRoleAccess();
  const meetupAccess = currentLibraryAccess?.meetups;

  // create Permalink
  const createPermalink = React.useCallback(
    async (value?: CreatePermaLinkDto) => {
      const toastLoading = notificationLoading("Create PermaLink");
      try {
        const isRoom = room !== "room";
        const dataToSend: CreatePermaLinkDto = {
          spaceId: (space as string) || "",
          roomId: isRoom ? (room as string) : "",
        };

        const result =
          await meetupService?.getOrCreatePermanentMeeting(dataToSend);
        setPermalink(result);
        const meetupLink =
          window.location.origin +
          window.location.pathname +
          `/${result?.id}/stream`;
        notificationDismiss(toastLoading);
        notification("success", "Copied  Permalink");
        copyToClipboard(meetupLink);
        // for create persistent link for stream
        const input: MeetForStreamInput = {
          meetId: result?.id || "",
          name: result?.title || "",
          description: result?.description || "",
          // tenant: tenant as string,
          space: space as string,
          room: isRoom ? (room as string) : null,
          // createdBy: userId,
          meetUsersType: MeetUsersTypeEnum.EntityType,
          meetupType: MeetupTypeEnum.Permalink,
          // users: [],
          meetStatus: MeetStatusEnum.Created,
          shortId: result?.shortId || "",
          passcode: result?.meetingAccess?.passcode || "",
        };
        await handleCreateMeetupForStream(input, handleToUpdateCacheMessage);
      } catch (error) {
        notificationDismiss(toastLoading);
        // notification("error", "Failed to create permalink");
        console.error("Failed to create permalink:", error);
      }
    },
    [
      room,
      space,
      meetupService,
      handleCreateMeetupForStream,
      handleToUpdateCacheMessage,
    ],
  ); // Add dependencies
  const menu: TMenu[] = useMemo(() => {
    const meetupMenu: TMenu[] = [];
    meetupAccess.meet === RoleAccessEnum.Create &&
      meetupMenu.push({
        title: "Meetup Now",
        icon: faCirclePlay,
        handler: () => changePanel("createMeetupNow"),
      });
    meetupAccess.meeting === RoleAccessEnum.Create &&
      meetupMenu.push({
        title: "Schedule",
        icon: faCalendarDaysLight,
        handler: () => {
          updateEditMeetupId("");
          changePanel("scheduleMeetup");
        },
      });
    meetupAccess.permalink === RoleAccessEnum.Create &&
      meetupMenu.push({
        title: "Copy Permalink",
        icon: faLinkSimple,
        handler: () => {
          createPermalink();
        },
      });

    return meetupMenu;
  }, [
    changePanel,
    createPermalink,
    meetupAccess.meet,
    meetupAccess.meeting,
    meetupAccess.permalink,
    updateEditMeetupId,
  ]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    currentMeetups.setPage(0);
    currentMeetups.setSearchTerm(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      currentMeetups.handleGetMeetups();
    }
  };
  const handleChangePastMeetups = (e: React.ChangeEvent<HTMLInputElement>) => {
    pastMeetups.setPage(0);
    pastMeetups.setSearchTerm(e.target.value);
  };

  const handleKeyDownPastMeetups = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Enter") {
      pastMeetups.handleGetMeetups();
    }
  };

  return (
    <div>
      <Actionbar
        title="Meetups"
        hasSearch
        searchboxProps={{
          value: toggler ? currentMeetups.searchTerm : pastMeetups.searchTerm,
          onChange: toggler ? handleChange : handleChangePastMeetups,
          onKeyDown: toggler ? handleKeyDown : handleKeyDownPastMeetups,
        }}
      >
        <div className={styles.meetupActionButtons}>
          {meetupAccess.root === RoleAccessEnum.Create && (
            <Menu items={menu}>
              <IconButton variant="outline" icon={faPlus} />
            </Menu>
          )}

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
            padding: "7px 5px",
          }}
        />
      </div>
      <div className={styles.meetups__items}>
        <div className={styles.meetups__items__messagesContainer}>
          {toggler ? (
            <>
              {currentMeetups?.loading && currentMeetups.page === 0 ? (
                <MeetupSkeleton />
              ) : (
                <>
                  {[...currentMeetups.meetups]
                    .reverse()
                    .map((meetup, index) => {
                      // const isLast = index === 0;
                      // if (isLast)
                      return (
                        meetsDisplayCriteria(meetup, space ?? "", roomId) && (
                          <div
                            key={meetup.id}
                            ref={
                              index === currentMeetups.meetups.length - 1
                                ? (lastMeetupRef as React.RefObject<HTMLDivElement>)
                                : null
                            }
                          >
                            <SingleMeetup
                              meetup={meetup}
                              changePanel={changePanel}
                              updateEditMeetupId={updateEditMeetupId}
                            />
                          </div>
                        )
                      );
                    })}
                  {currentMeetups.loadingMore && <MeetupSkeleton />}
                </>
              )}
            </>
          ) : (
            <PastMeetups changePanel={changePanel} />
          )}
        </div>
      </div>
    </div>
  );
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
  let text = "";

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
  const { updateUserMeetupStatus } = useMeetupContext();
  const user = useUser();
  const changeMeetupPermalinkTitle = useChangeMeetupPermalinkTitle();
  // const duration = "";
  const { clock, timer, duration, resetTimer, timerRunning, toggleTimer } =
    useTimeTracker(
      parseMeetupStartTime(meetup?.session?.startedAt ?? meetup?.startTime),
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
    menuArray.push({
      title: "Copy Link",
      icon: faCopy,
      handler: () => {
        const meetupLink =
          window.location.origin +
          window.location.pathname +
          `/${meetup.id}/stream`;
        copyToClipboard(meetupLink);
      },
    });
    if (
      meetup.type === AVMeetupType.Meeting ||
      meetup.type === AVMeetupType.ScheduledMeeting
    ) {
      menuArray = [
        ...menuArray,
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
        // {
        //   title: "Copy Link",
        //   icon: faCopy,
        //   handler: () => {
        //     const meetupLink =
        //       window.location.origin +
        //       window.location.pathname +
        //       `/${meetup.id}/stream`;
        //     copyToClipboard(meetupLink);
        //   },
        // },
      ];
    }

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

  const isMeetup = meetup ? true : false;

  const handleRedirectMirrorPage = React.useCallback(
    (mirrorId: string, spaceId: string) => {
      const mirrorRoute = toSpace(
        {
          space: spaceId || (space as string),
          page: "meetups",
          extension: ["mirror", mirrorId],
        },
        isRoom,
        isMeetup,
      );
      router.push(mirrorRoute);
    },
    [isMeetup, space, router, isRoom, toSpace],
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
      let sessionStatus: string | React.JSX.Element = "";

      if (meetingType === AVMeetupType.ScheduledMeeting) {
        if (session && session?.startedAt) {
          sessionStatus = duration;
        } else if (session && !session.startedAt) {
          sessionStatus = meetEvent ? `${meetEvent?.duration}` : "";
        } else session && meetup.recurrence && !session.startedAt;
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
    [duration, meetEvent, meetup], // Dependency array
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
          {meetup?.title || ""}
        </h3>
        <div className="flex items-center gap-2">
          {meetup.type === AVMeetupType.ScheduledMeeting && (
            <MeetupJoinStatusComponent
              participants={meetup?.participants}
              userId={user.id}
              email={user.email}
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
        meetup?.session && meetup?.session?.state !== "Closed" ? (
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
