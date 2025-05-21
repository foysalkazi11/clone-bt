import {
  BasicMeetup,
  ContentFragment,
  DirectMessageFragment,
  DurationUnitEnum,
  InviteCategoryEnum,
  InviteStatusType,
  InviteType,
  MeetingJoinStatusEnum,
  MeetStatusEnum,
  MeetupTypeEnum,
  MessageFragment,
} from "@type/graphql";
import React, { useEffect, useState } from "react";

import styles from "./AccessStatus.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import {
  faThumbTack,
  faReply,
  IconDefinition,
  faCalendarDays,
  faClock,
  faCalendarPlus,
  faRightToBracket,
} from "@fortawesome/pro-light-svg-icons";
import TippyTooltip from "library/tippy";
import getDateAgo from "utils/date/getDateAgo";
import { format, parseISO } from "date-fns";
import { faCircleExclamation } from "@fortawesome/pro-solid-svg-icons";
import { meetIcon } from "../postForMeet/PostForMeet.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import { faEllipsis } from "@fortawesome/pro-regular-svg-icons";
import useEditorContent from "hooks/utils/useEditorContent";
import { useParams, useRouter } from "next/navigation";
import { MessageParams } from "@atomic/organism/Threads/types";
import Link from "next/link";
import getUserName from "utils/string/userName";
import Content from "@atomic/molecules/Content/Content.component";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_A_MEETUP_INFO_GLOBAL,
  UPDATE_USER_MEETING_JOIN_STATUS,
} from "@graphql/meetup.graphql";
import notification from "library/notification";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import { MessageViewFrom } from "@atomic/organism/Streams/Streams.component";

interface AccessStatusProps {
  /** If the post is a comment */
  isComment?: boolean;
  /** If the post is a reply */
  isReply?: boolean;
  /** To track the last post */
  /** Handler for opening file or image in modal */
  onModal?: (context: ContentFragment) => void;
  message: DirectMessageFragment;
  onReply: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  /** message view from client or admin */
  viewFrom?: MessageViewFrom;
}
const AccessStatus = (props: AccessStatusProps) => {
  const { message, onReply, onEdit, onDelete } = props;
  const { createdAt, inviteInfo, senderInfo, meetInfo } = message;

  const { inviteType, status } = inviteInfo!;
  const date = parseISO(createdAt);
  const inviteStatus = STATUS[status];

  if (
    inviteType === InviteType.Meet &&
    meetInfo?.meetupType === MeetupTypeEnum.Meeting
  ) {
    return <MeetupInviteMessage {...props} />;
  }

  return (
    <article className={styles.post}>
      <Avatar
        size="2.5000rem"
        src={
          "https://development-bigtopa-bucket.s3.amazonaws.com/blending/logo"
        }
        className="mr-5"
      />
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>Admin</h4>
              {createdAt ? (
                <TippyTooltip content={getDateAgo(date)}>
                  <span className="ml-2 mr-2">{format(date, "h:mm a")}</span>
                </TippyTooltip>
              ) : (
                ""
              )}
            </div>
            <div id="post" className={styles.post__action}>
              <IconButton
                icon={faReply}
                size={25}
                iconSize={15}
                onClick={onReply}
              />
              {/* {senderInfo?._id === userId && (
                <Menu
                  items={[
                    ...(senderInfo?._id === userId
                      ? [
                          {
                            title: "Edit",
                            icon: faEdit,
                            handler: () => onEdit(message),
                          },
                          {
                            title: "Delete",
                            icon: faTrash,
                            handler: () => onDelete(_id!, spaceInfo?.slug!),
                          },
                        ]
                      : []),
                  ]}
                >
                  <IconButton icon={faEllipsis} size={25} iconSize={15} />
                </Menu>
              )} */}
            </div>
          </header>

          <span className={styles.post__status}>
            <Icon
              className="mr-1"
              size={16}
              icon={inviteStatus.icon}
              color={inviteStatus.color}
            />
            {inviteStatus.title}
          </span>
          <p className={styles.post__message}>
            Your access to the BigTopa workspace is {inviteStatus.status}. You
            can message space admin concerning this action.
          </p>
        </div>
      </div>
    </article>
  );
};

export default AccessStatus;

const MeetupInviteMessage = (props: AccessStatusProps) => {
  const {
    message,
    onReply,
    onEdit,
    onDelete,
    isComment,
    isReply,
    onModal = () => {},
    viewFrom,
  } = props;
  const {
    createdAt,
    inviteInfo,
    senderInfo,
    meetInfo,
    inheritance,
    adminSenderInfo,
    content,
    files,
    links,
  } = message;
  const { inviteType, status } = inviteInfo!;
  const date = parseISO(createdAt);
  const inviteStatus = STATUS[status];
  const { profile } = useParams<MessageParams>();
  const { email } = useUser();
  const { slug: tenant } = useTenant();

  const meetupDateAndTime = React.useMemo(
    () =>
      formatEventTime(
        meetInfo?.scheduleMessageSetting?.date || "",
        "",
        parseInt(meetInfo?.scheduleMessageSetting?.duration || "0"),
        meetInfo?.scheduleMessageSetting?.durationUnit ||
          DurationUnitEnum.Minutes, // Default to "Minutes"
      ),
    [
      meetInfo?.scheduleMessageSetting?.date,
      meetInfo?.scheduleMessageSetting?.duration,
      meetInfo?.scheduleMessageSetting?.durationUnit,
    ],
  );

  const { room, space } = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = room !== "room";
  // const meetupJoinStatus =
  //   meetInfo?.scheduleMeetMembers?.[0]?.meetingJoinStatus;
  const output = useEditorContent(content);

  const [meetupJoinStatus, setMeetupJoinStatus] =
    useState<MeetingJoinStatusEnum>(MeetingJoinStatusEnum.Waiting);

  const handleUpdateMeetupJoinStatus = async (
    joinStatus: MeetingJoinStatusEnum,
    meetId: string = "",
  ) => {
    setMeetupJoinStatus(joinStatus);
    if (meetId) {
      handleUpdateScheduleMeetingStatus(meetId, joinStatus);
    }
  };

  const [updateScheduleMeetingStatus, { loading: updateStatusLoading }] =
    useMutation(UPDATE_USER_MEETING_JOIN_STATUS);

  const handleUpdateScheduleMeetingStatus = async (
    meetId: string,
    joinStatus: MeetingJoinStatusEnum,
  ) => {
    if (!meetId || !joinStatus)
      return notification("error", "Not Found Meetup for update status");
    try {
      await updateScheduleMeetingStatus({
        variables: {
          input: { meetId, joinStatus, tenantId: tenant, email },
        },
      });
      // setIsMeetupStatusUpdated(true);
      notification("success", "Meetup join status updated");
    } catch (error) {
      notification("error", "Failed to update meeting status");
    }
  };

  //  const handleRedirectMirrorPage = React.useCallback(
  //    (mirrorId: string, spaceId: string) => {
  //      const mirrorRoute = toSpace(
  //        {
  //          space: spaceId || (space as string),
  //          page: "meetups",
  //          extension: ["mirror", mirrorId],
  //        },
  //        isRoom,
  //      );
  //      router.push(mirrorRoute);
  //    },
  //    [space, router, isRoom, toSpace],
  //  );

  const handleJoinMeet = React.useCallback(
    async (
      meetupInfo: BasicMeetup,
      // receiverInfo: UserProfile,
      // chatId: string,
    ) => {
      if (!meetupInfo?.meetId)
        return notification("error", "No meetup found !!!");
      let streamRoute = "";

      streamRoute = toSpace(
        {
          space: (space as string) || "",
          page: "meetups",
          extension: ["mirror", meetupInfo?.meetId],
        },
        isRoom,
      );

      router.push(streamRoute);
    },
    [toSpace, space, isRoom, router],
  );

  useEffect(() => {
    if (meetInfo?.scheduleMeetMembers?.[0]?.meetingJoinStatus) {
      handleUpdateMeetupJoinStatus(
        meetInfo?.scheduleMeetMembers?.[0]?.meetingJoinStatus,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meetInfo?.scheduleMeetMembers]);

  return (
    <article className={styles.meetupInvitePost}>
      <IconButton
        size={36}
        variant="gray"
        icon={meetIcon(meetInfo?.meetupType as MeetupTypeEnum)}
        className="mr-5"
        style={{
          cursor: "default",
        }}
        iconSize={16}
      />
      <div className={styles.meetupInvitePost__content}>
        <div className={styles.meetupInvitePost__content_main}>
          {inheritance?.link && !isReply && !isComment && !profile && (
            <TippyTooltip content={inheritance.breadcrumb}>
              <Link
                href={inheritance?.link}
                className={styles.meetupInvitePost__space}
              >
                {/* {mediaId && (
                  <Icon icon={faFolders} size={16} className="mr-1" />
                )}
                {blogInfo && (
                  <Icon icon={faMessagePen} size={16} className="mr-1" />
                )} */}
                {inheritance?.source}
              </Link>
            </TippyTooltip>
          )}
          <header className={styles.meetupInvitePost__header}>
            <div className={styles.meetupInvitePost__info}>
              <div className="flex items-center">
                <p
                  className={styles.meetupInvitePost__info__adminName}
                >{`${getUserName(senderInfo)} ${adminSenderInfo ? `(Admin)` : ""}`}</p>
                {createdAt ? (
                  <TippyTooltip content={getDateAgo(date)}>
                    <span className="ml-2 mr-2">{format(date, "h:mm a")}</span>
                  </TippyTooltip>
                ) : (
                  ""
                )}
              </div>
              <h4 className={styles.meetupInvitePost__info__title}>
                {meetInfo?.name}
              </h4>
            </div>
            <div
              id="meetupInvitePost"
              className={styles.meetupInvitePost__action}
            >
              <IconButton
                icon={faReply}
                size={25}
                iconSize={15}
                onClick={onReply}
              />
              {/* {senderInfo?._id === userId && (
                <Menu
                  items={[
                    ...(senderInfo?._id === userId
                      ? [
                          {
                            title: "Edit",
                            icon: faEdit,
                            handler: () => onEdit(message),
                          },
                          {
                            title: "Delete",
                            icon: faTrash,
                            handler: () => onDelete(_id!, spaceInfo?.slug!),
                          },
                        ]
                      : []),
                  ]}
                >
                  <IconButton icon={faEllipsis} size={25} iconSize={15} />
                </Menu>
              )} */}
            </div>
          </header>

          {/* <span className={styles.meetupInvitePost__status}>
            <Icon
              className="mr-1"
              size={16}
              icon={inviteStatus.icon}
              color={inviteStatus.color}
            />
            {inviteStatus.title}
          </span> */}
          <p className={styles.meetupInvitePost__description}>
            {meetInfo?.description}
          </p>
          <p
            className={styles.post__message}
            dangerouslySetInnerHTML={{ __html: output }}
          />

          <section className={styles.files}>
            {files &&
              files.length > 0 &&
              files.map((file) => (
                <Content
                  key={file._id}
                  content={file}
                  onViewContent={onModal}
                />
              ))}
            {links &&
              links.length > 0 &&
              links.map((link) => (
                <Content
                  key={link._id}
                  content={link}
                  onViewContent={onModal}
                />
              ))}
          </section>
          {meetupDateAndTime && (
            <div className={styles.meetupInvitePost__dateAndTime}>
              <div className="flex items-center gap-2">
                <Icon icon={faCalendarDays} size={16} color="primary" />
                <span> {meetupDateAndTime?.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon icon={faClock} size={16} color="primary" />
                <span> {meetupDateAndTime?.duration}</span>
              </div>
            </div>
          )}

          {
            viewFrom === "client" &&
            meetInfo?.meetStatus !== MeetStatusEnum.Started &&
            meetInfo?.meetStatus !== MeetStatusEnum.Closed ? (
              <div className="flex flex-col items-start gap-7 mt-5 sm:flex-row">
                <div className={styles.meetupInvitePost__responseBox}>
                  <button
                    className={`${styles.meetupInvitePost__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Yes ? styles["meetupInvitePost__responseBox--buttonActive"] : ""}`}
                    onClick={() =>
                      handleUpdateMeetupJoinStatus(
                        MeetingJoinStatusEnum.Yes,
                        meetInfo?.meetId || "",
                      )
                    }
                  >
                    Yes
                  </button>
                  <button
                    className={`${styles.meetupInvitePost__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Maybe ? styles["meetupInvitePost__responseBox--buttonActive"] : ""}`}
                    onClick={() =>
                      handleUpdateMeetupJoinStatus(
                        MeetingJoinStatusEnum.Maybe,
                        meetInfo?.meetId || "",
                      )
                    }
                  >
                    Maybe
                  </button>
                  <button
                    className={`${styles.meetupInvitePost__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.No ? styles["meetupInvitePost__responseBox--buttonActive"] : ""}`}
                    onClick={() =>
                      handleUpdateMeetupJoinStatus(
                        MeetingJoinStatusEnum.No,
                        meetInfo?.meetId || "",
                      )
                    }
                  >
                    No
                  </button>
                  <button
                    className={`${styles.meetupInvitePost__responseBox__button} `}
                    onClick={() =>
                      handleUpdateMeetupJoinStatus(
                        MeetingJoinStatusEnum.No,
                        meetInfo?.meetId || "",
                      )
                    }
                  >
                    <Icon
                      // onClick={() => setIsAddNote((pre) => !pre)}
                      icon={faEllipsis}
                      size={16}
                      color="primary"
                    />
                  </button>
                </div>
                <button
                  className={`${styles.meetupInvitePost__responseBox__button} flex items-center gap-2`}
                >
                  <Icon
                    // onClick={() => setIsAddNote((pre) => !pre)}
                    icon={faCalendarPlus}
                    size={16}
                    color="primary"
                  />
                  <span className={styles.meetupInvitePost__responseBox__title}>
                    Add To Calender
                  </span>
                </button>
              </div>
            ) : null
            // <button
            //   className={`${styles.meetupInvitePost__responseBox__button} flex items-center gap-2 mt-5`}
            // >
            //   <Icon
            //     onClick={() => handleJoinMeet(meetInfo)}
            //     icon={faRightToBracket}
            //     size={16}
            //     color="primary"
            //   />
            //   <span className={styles.meetupInvitePost__responseBox__title}>
            //     Join Now
            //   </span>
            // </button>
          }
        </div>
      </div>
    </article>
  );
};

const STATUS: {
  [key: string]: {
    title: string;
    status: string;
    icon: TFontawesomeIcon;
    color: string;
  };
} = {
  [InviteStatusType.Rejected]: {
    title: "Access Denied",
    status: "denied",
    icon: faCircleExclamation,
    color: "red",
  },
  [InviteStatusType.Pending]: {
    title: "Access Requested",
    status: "requested",
    icon: faCircleExclamation,
    color: "#d7d40a",
  },
  [InviteStatusType.Accepted]: {
    title: "Access Granted",
    status: "granted",
    icon: faThumbTack,
    color: "green",
  },
};
