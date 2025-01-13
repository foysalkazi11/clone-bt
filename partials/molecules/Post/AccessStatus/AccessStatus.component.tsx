import {
  DirectMessageFragment,
  InviteCategoryEnum,
  InviteStatusType,
  InviteType,
  MeetingJoinStatusEnum,
  MeetupTypeEnum,
} from "@type/graphql";
import React from "react";

import styles from "./AccessStatus.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faThumbTack,
  faReply,
  IconDefinition,
  faCalendarDays,
  faClock,
  faCalendarPlus,
} from "@fortawesome/pro-light-svg-icons";
import TippyTooltip from "library/tippy";
import getDateAgo from "utils/date/getDateAgo";
import { format, parseISO } from "date-fns";
import { faCircleExclamation } from "@fortawesome/pro-solid-svg-icons";
import { meetIcon } from "../postForMeet/PostForMeet.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import { faEllipsis } from "@fortawesome/pro-regular-svg-icons";

interface AccessStatusProps {
  message: DirectMessageFragment;
  onReply: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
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
        size="4rem"
        src={
          "https://development-bigtopa-bucket.s3.amazonaws.com/blending/logo"
        }
        className="mr-20"
      />
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>Admin</h4>
              {createdAt ? (
                <TippyTooltip content={getDateAgo(date)}>
                  <span className="ml-10 mr-10">{format(date, "h:mm a")}</span>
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
              className="mr-5"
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
  const { message, onReply, onEdit, onDelete } = props;
  const { createdAt, inviteInfo, senderInfo, meetInfo } = message;
  const { inviteType, status } = inviteInfo!;
  const date = parseISO(createdAt);
  const inviteStatus = STATUS[status];
  const meetupDateAndTime = formatEventTime(
    meetInfo?.startedTime?.toString() as string,
    "",
    parseInt(meetInfo?.scheduleMessageSetting?.duration || "0"),
  );
  const meetupJoinStatus =
    meetInfo?.scheduleMeetMembers?.[0]?.meetingJoinStatus;

  return (
    <article className={styles.meetupInvitePost}>
      <IconButton
        size={36}
        variant="gray"
        icon={meetIcon(meetInfo?.meetupType as MeetupTypeEnum)}
        className="mr-20"
        style={{
          cursor: "default",
        }}
        iconSize={16}
      />
      <div className={styles.meetupInvitePost__content}>
        <div className={styles.meetupInvitePost__content_main}>
          <header className={styles.meetupInvitePost__header}>
            <div className={styles.meetupInvitePost__info}>
              <h4>{meetInfo?.name}</h4>

              {createdAt ? (
                <TippyTooltip content={getDateAgo(date)}>
                  <span className="ml-10 mr-10">{format(date, "h:mm a")}</span>
                </TippyTooltip>
              ) : (
                ""
              )}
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
              className="mr-5"
              size={16}
              icon={inviteStatus.icon}
              color={inviteStatus.color}
            />
            {inviteStatus.title}
          </span> */}
          <p className={styles.meetupInvitePost__message}>
            {meetInfo?.description}
          </p>
          {meetupDateAndTime && (
            <div className={styles.meetupInvitePost__dateAndTime}>
              <div className="d-flex ai-center gap-10">
                <Icon icon={faCalendarDays} size={16} color="primary" />
                <span> {meetupDateAndTime.slice(17)}</span>
              </div>
              <div className="d-flex ai-center gap-10">
                <Icon icon={faClock} size={16} color="primary" />
                <span> {meetupDateAndTime.slice(0, 16)}</span>
              </div>
            </div>
          )}

          <div className="d-flex ai-center gap-30 mt-20">
            <div className={styles.meetupInvitePost__responseBox}>
              <button
                className={`${styles.meetupInvitePost__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Yes ? styles["meetupInvitePost__responseBox--buttonActive"] : ""}`}
                // onClick={() =>
                //   handleUpdateMeetupJoinStatus(
                //     MeetingJoinStatusEnum.Yes,
                //     meetupId,
                //   )
                // }
              >
                <span className={styles.meetupInvitePost__responseBox__title}>
                  Yes
                </span>
              </button>
              <button
                className={`${styles.meetupInvitePost__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Maybe ? styles["meetupInvitePost__responseBox--buttonActive"] : ""}`}
                // onClick={() =>
                //   handleUpdateMeetupJoinStatus(
                //     MeetingJoinStatusEnum.Maybe,
                //     meetupId,
                //   )
                // }
              >
                <span className={styles.meetupInvitePost__responseBox__title}>
                  Maybe
                </span>
              </button>
              <button
                className={`${styles.meetupInvitePost__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.No ? styles["meetupInvitePost__responseBox--buttonActive"] : ""}`}
                // onClick={() =>
                //   handleUpdateMeetupJoinStatus(
                //     MeetingJoinStatusEnum.No,
                //     meetupId,
                //   )
                // }
              >
                <span className={styles.meetupInvitePost__responseBox__title}>
                  No
                </span>
              </button>
              <button
                className={`${styles.meetupInvitePost__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.No ? styles["meetupInvitePost__responseBox--buttonActive"] : ""}`}
                // onClick={() =>
                //   handleUpdateMeetupJoinStatus(
                //     MeetingJoinStatusEnum.No,
                //     meetupId,
                //   )
                // }
              >
                <span className={styles.meetupInvitePost__responseBox__title}>
                  <Icon
                    // onClick={() => setIsAddNote((pre) => !pre)}
                    icon={faEllipsis}
                    size={16}
                    color="primary"
                  />
                </span>
              </button>
            </div>
            <button
              className={`${styles.meetupInvitePost__responseBox__button} d-flex ai-center gap-10`}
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
        </div>
      </div>
    </article>
  );
};

const STATUS: {
  [key: string]: {
    title: string;
    status: string;
    icon: IconDefinition;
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
