import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Message.module.scss";
import { userStatus } from "hooks/api/useActivitiyStatus";
import Status from "@atomic/atoms/Status/Status.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { DirectConversationsQuery } from "@type/graphql";
import { useUser } from "context/Auth.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Link from "next/link";
import imagePaths from "configs/images";
import { useTenant } from "context/Tenant.context";
import { useParams, usePathname, useRouter } from "next/navigation";
import AvatarGrid from "@atomic/atoms/Avatar/AvatarGrid.component";
import { useReactiveVar } from "@apollo/client";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

export type Conversation =
  DirectConversationsQuery["listChatData"]["participants"][number];
const Message = (message: Conversation & { isAdmin?: boolean }) => {
  const { chatId, chatInfo, createdAt, senderId, plainContent, isAdmin } =
    message;

  const { userList, chatUserName } = chatInfo!;
  const router = useRouter();
  const { id } = useUser();
  const navigation = useNavigation();
  const pathname = usePathname();
  const { profile } = useParams<{ profile: string }>();
  const status = useReactiveVar(userStatus);
  const { closePanel } = usePanel();
  const isMd = useMediaQuery("md");
  if (!userList || !userList?.length) return <Message.Skeleton />;
  const date = getDateAgo(parseISO(createdAt));
  const count = (userList && userList?.length) || 2;

  const navigationToStream = (chatId: string) => {
    const route = isAdmin
      ? `${pathname}/?chatId=${chatId}`
      : navigation.toSpace({
          page: routes.library.messages,
          extension: [chatId!],
        });

    router.push(route);
    if (isMd) {
      closePanel("right");
    }
  };
  return (
    <div
      // href={
      //   isAdmin
      //     ? `${pathname}/?chatId=${chatId}`
      //     : navigation.toSpace({
      //         page: routes.library.messages,
      //         extension: [chatId!],
      //       })
      // }
      onClick={() => navigationToStream(chatId as string)}
    >
      <article
        className={`${styles.message} ${profile === chatId ? styles["message--active"] : ""}`}
      >
        <AvatarGrid size={45} participants={userList} placement="left" />
        <div className={styles.message__content}>
          <header className={styles.message__title}>
            {count > 2 ? (
              <i className={styles.message__count}>{count}</i>
            ) : (
              <Status online={status[getOtherUser(userList, id)]?.online} />
            )}
            <h3>{chatUserName}</h3>
            <span>{date}</span>
          </header>
          <p className={styles.message__text}>
            <b style={{ fontWeight: 500 }}>{senderId === id ? "You: " : ""}</b>
            {plainContent}
          </p>
        </div>
      </article>
    </div>
  );
};

function getOtherUser(user: any, myself: string) {
  if (!user) return "";
  if (!user.length) return "";
  if (user.length !== 2) return "";

  const otherUser = user.find((user: any) => user._id !== myself);
  if (!otherUser) return "";

  return otherUser._id;
}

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
