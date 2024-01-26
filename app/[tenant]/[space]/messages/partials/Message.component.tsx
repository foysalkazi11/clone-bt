import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React, { useMemo } from "react";

import styles from "./Message.module.scss";
import { ConversationsQuery } from "@type/graphql";
import { generateHTML } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";

type TMessage = ConversationsQuery["listChatsUsers"]["participants"][number];
const Message = (props: TMessage) => {
  const {
    message: { content },
    user,
  } = props;

  const output = useMemo(() => {
    if (!content) return "";
    try {
      const result = JSON.parse(content);
      return generateHTML(result, [StarterKit, TextAlign, Link, Image]);
    } catch (e) {
      return content;
    }
  }, [content]);

  return (
    <article className={styles.message}>
      <Avatar size="4.5rem" src={null} />
      <div className={styles.message__content}>
        <header className={styles.message__title}>
          <h3>{user.displayName}</h3>
          <span>2 hours ago</span>
        </header>
        <p className={styles.message__text} dangerouslySetInnerHTML={{ __html: output }} />
      </div>
    </article>
  );
};

export default Message;
