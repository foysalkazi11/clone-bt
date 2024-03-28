import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Message.module.scss";
import { ConversationsQuery } from "@type/graphql";
import useEditorContent from "hooks/utils/useEditorContent";
import getDateDistance from "utils/date/getDateDistance";
import { userStatus } from "hooks/api/useActivitiyStatus";
import Status from "@atomic/atoms/Status/Status.component";

type TMessage = ConversationsQuery["listChatsUsers"]["participants"][number];
const Message = (props: TMessage) => {
  const { message, user } = props;
  const date = getDateDistance(message?.createdAt!);
  const output = useEditorContent(message?.content);

  const status = userStatus();

  return (
    <article className={styles.message}>
      <Avatar size="4.5rem" src={user?.image} />
      <div className={styles.message__content}>
        <header className={styles.message__title}>
          <Status online={status[user?._id!]} />
          <h3>{user?.displayName}</h3>
          <span>{date}</span>
        </header>
        <p className={styles.message__text} dangerouslySetInnerHTML={{ __html: output }}></p>
      </div>
    </article>
  );
};

export default Message;
