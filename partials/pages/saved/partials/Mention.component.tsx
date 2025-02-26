import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Mention.module.scss";
import Status from "@atomic/atoms/Status/Status.component";
import { SavedMessagesQuery } from "@type/graphql";
import useEditorContent from "hooks/utils/useEditorContent";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

type Mention = SavedMessagesQuery["listPinMessages"]["items"][number];
const Mention = (props: Mention) => {
  const { senderInfo, content } = props;
  const output = useEditorContent(content);
  return (
    <article className={styles.mention}>
      <Avatar size="2.8125rem" src={senderInfo?.image} />
      <div className={styles.mention__content}>
        <header className={styles.mention__title}>
          <h3>
            <Status online={Math.random() > 0.5} /> {senderInfo?.displayName}
          </h3>
          <span>4 hours ago</span>
        </header>
        <p className={styles.mention__text} dangerouslySetInnerHTML={{ __html: output }} />
      </div>
    </article>
  );
};

const MentionSkeleton = () => {
  return (
    <div className={styles.mentionSkeleton}>
      <div className={styles.mentionSkeleton__image}>
        <Skeleton circle width={45} height={45} />
      </div>
      <div className={styles.mentionSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"100%"} />
      </div>
    </div>
  );
};

Mention.Skeleton = MentionSkeleton;

export default Mention;
