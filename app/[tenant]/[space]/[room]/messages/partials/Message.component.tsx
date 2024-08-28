import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Message.module.scss";
import useEditorContent from "hooks/utils/useEditorContent";
import getDateDistance from "utils/date/getDateDistance";
import { userStatus } from "hooks/api/useActivitiyStatus";
import Status from "@atomic/atoms/Status/Status.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { ConversationFragment } from "@type/graphql";
import { useUser } from "context/Auth.context";

const Message = (message: ConversationFragment) => {
  const {
    createdAt,
    plainContent,
    senderId,
    senderInfo,
    receiverId,
    receiverInfo,
  } = message;
  const { id } = useUser();
  const status = userStatus();

  const userInfo =
    receiverId === id
      ? {
          _id: senderId,
          displayName: senderInfo?.displayName,
          image: "",
        }
      : {
          _id: receiverId,
          displayName: receiverInfo?.displayName,
          image: "",
        };

  const date = getDateDistance(createdAt);
  return (
    <article className={styles.message}>
      <Avatar size="4.5rem" src={userInfo.image} />
      <div className={styles.message__content}>
        <header className={styles.message__title}>
          <Status online={status[userInfo?._id!]} />
          <h3>{message?.receiverInfo?.displayName}</h3>
          <span>{date}</span>
        </header>
        <p className={styles.message__text}>{plainContent}</p>
      </div>
    </article>
  );
};

const MessageSkeleton = () => {
  return (
    <div className={styles.messageSkeleton}>
      <div className={styles.messageSkeleton__image}>
        <Skeleton circle width={45} height={45} />
      </div>
      <div className={styles.messageSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"100%"} />
      </div>
    </div>
  );
};

Message.Skeleton = MessageSkeleton;

export default Message;
