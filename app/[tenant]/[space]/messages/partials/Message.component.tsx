import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React, { useMemo } from "react";

import styles from "./Message.module.scss";
import { ConversationsQuery } from "@type/graphql";
import useEditorContent from "hooks/utils/useEditorContent";

type TMessage = ConversationsQuery["listChatsUsers"]["participants"][number];
const Message = (props: TMessage) => {
  const { message, user } = props;
  const output = useEditorContent(message?.content);
  return (
    <article className={styles.message}>
      <Avatar size="4.5rem" src={null} />
      <div className={styles.message__content}>
        <header className={styles.message__title}>
          <h3>{user?.displayName}</h3>
          <span>2 hours ago</span>
        </header>
        <p className={styles.message__text} dangerouslySetInnerHTML={{ __html: output }} />
      </div>
    </article>
  );
};

export default Message;
