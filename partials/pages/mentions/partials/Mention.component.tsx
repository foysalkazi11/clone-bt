import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Mention.module.scss";
import Status from "@atomic/atoms/Status/Status.component";
import { MentionsQuery } from "@type/graphql";
import useEditorContent from "hooks/utils/useEditorContent";
import { userStatus } from "hooks/api/useActivitiyStatus";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import routes from "routes";
import { useSearchParams } from "next/navigation";
import { useRoom } from "context/Room.context";
import { useMeetupContext } from "context/Meetup.context";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";

type Mention = MentionsQuery["listMentions"]["items"][number];
const Mention = (props: Mention) => {
  const { _id, senderInfo, content, createdAt, space } = props;
  const output = useEditorContent(content!);
  const { isRoom } = useRoom();
  const { isMeetup } = useMeetupContext();
  const status = userStatus();
  const navigation = useNavigation();
  const searchParams = useSearchParams();
  const messagePointer = searchParams.get(SearchParams.MESSAGE_POINTER);

  return (
    <Link
      href={navigation.toSpace(
        {
          space: space!,
          page: routes.library.mentions,
          queryParams: { [SearchParams.MESSAGE_POINTER]: _id! },
        },
        isRoom,
        isMeetup,
      )}
    >
      <article
        className={`${styles.mention} ${
          messagePointer === _id ? styles["mention--active"] : ""
        }`}
      >
        <Avatar size="2.8125rem" src={senderInfo?.image} />
        <div className={styles.mention__content}>
          <header className={styles.mention__title}>
            <h3>
              <Status online={status[senderInfo?._id!].online} />{" "}
              {senderInfo?.displayName}
            </h3>
            <span>{createdAt && getDateAgo(parseISO(createdAt))}</span>
          </header>
          <p
            className={styles.mention__text}
            dangerouslySetInnerHTML={{ __html: output }}
          />
        </div>
      </article>
    </Link>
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
