import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Message.module.scss";
import { ConversationsQuery } from "@type/graphql";
import useEditorContent from "hooks/utils/useEditorContent";
import getDateDistance from "utils/date/getDateDistance";
import { userStatus } from "hooks/api/useActivitiyStatus";
import Status from "@atomic/atoms/Status/Status.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

type TMessage = ConversationsQuery["listChatsUsers"]["participants"][number];
const Message = (message: TMessage) => {
  const date = getDateDistance(message?.createdAt!);
  const output = useEditorContent(message?.content);

  const status = userStatus();

  return (
    <article className={styles.message}>
      <Avatar size="4.5rem" src={message?.receiverInfo?.image} />
      <div className={styles.message__content}>
        <header className={styles.message__title}>
          <Status online={status[message?.receiverInfo?._id!]} />
          <h3>{message?.receiverInfo?.displayName}</h3>
          <span>{date}</span>
        </header>
        <p
          className={styles.message__text}
          dangerouslySetInnerHTML={{ __html: output }}
        ></p>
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
