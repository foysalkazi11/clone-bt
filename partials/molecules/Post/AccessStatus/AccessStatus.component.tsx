import {
  DirectMessageFragment,
  InviteCategoryEnum,
  InviteStatusType,
} from "@type/graphql";
import React from "react";

import styles from "./AccessStatus.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faThumbTack,
  faReply,
  faEdit,
  faTrash,
  faEllipsis,
  IconDefinition,
  faCircleAmpersand,
} from "@fortawesome/pro-light-svg-icons";
import emojis from "emoji-picker-react/dist/data/emojis";
import TippyTooltip from "library/tippy";
import getDateAgo from "utils/date/getDateAgo";
import getUserName from "utils/string/userName";
import { Content } from "vaul";
import { date } from "zod";
import EmojiKeyboard, { Emojis } from "../partials/Emoji";
import { format, parseISO } from "date-fns";
import {
  faCircleExclamation,
  faExclamation,
} from "@fortawesome/pro-solid-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface AccessStatusProps {
  message: DirectMessageFragment;
  onReply: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}
const AccessStatus = (props: AccessStatusProps) => {
  const { message, onReply, onEdit, onDelete } = props;
  const { createdAt, inviteInfo, senderInfo } = message;
  const { inviteType, status } = inviteInfo!;
  const date = parseISO(createdAt);
  const inviteStatus = STATUS[status];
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
