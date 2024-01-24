import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Message.module.scss";
import { ConversationsQuery } from "@type/graphql";

type TMessage = ConversationsQuery["listChatsUsers"]["participants"][number];
const Message = (props: TMessage) => {
  const { message, user } = props;

  return (
    <article className={styles.message}>
      <Avatar size="4.5rem" src="/background/smoothies.jpg" />
      <div className={styles.message__content}>
        <header className={styles.message__title}>
          <h3>{user.displayName}</h3>
          <span>2 hours ago</span>
        </header>
        <p className={styles.message__text}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam, quas.Lorem ipsum dolor sit amet,
          consectetur adipisicing elit. Aperiam, quas.
        </p>
      </div>
    </article>
  );
};

export default Message;
