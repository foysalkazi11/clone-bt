import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import React from "react";

import styles from "./Message.module.scss";
import useEditorContent from "hooks/utils/useEditorContent";
import getDateDistance from "utils/date/getDateDistance";
import { userStatus } from "hooks/api/useActivitiyStatus";
import Status from "@atomic/atoms/Status/Status.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import {
  ConversationFragment,
  DirectConversationQuery,
  DirectConversationsQuery,
} from "@type/graphql";
import { useUser } from "context/Auth.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import Link from "next/link";
import imagePaths from "configs/images";
import { useTenant } from "context/Tenant.context";
import { useParams } from "next/navigation";

type Conversation =
  DirectConversationsQuery["listChatData"]["participants"][number];
const Message = (message: Conversation) => {
  const { chatId, chatInfo, createdAt, senderId, plainContent } = message;
  const { altName, chatLogo, userList, chatUserName } = chatInfo!;

  const { id } = useUser();
  const { id: tenant } = useTenant();
  const navigation = useNavigation();
  const { profile } = useParams<{ profile: string }>();

  const status = userStatus();

  // const userInfo =
  //   receiverId === id
  //     ? {
  //         _id: senderId,
  //         displayName: senderInfo?.displayName,
  //         image: "",
  //       }
  //     : {
  //         _id: receiverId,
  //         displayName: receiverInfo?.displayName,
  //         image: "",
  //       };

  const date = getDateDistance(createdAt);
  const name = altName || chatUserName;
  const logo =
    chatLogo ||
    imagePaths.profile(
      tenant,
      userList[userList.length - 1]._id,
      "avatar",
      true,
    );
  // const status = status[userInfo?._id!];
  const conversationStatus = true;
  return (
    <Link
      href={navigation.toSpace({
        page: routes.library.messages,
        extension: [chatId!],
      })}
    >
      <article
        className={`${styles.message} ${profile === chatId ? styles["message--active"] : ""}`}
      >
        <Avatar size="4.5rem" src={logo} />
        <div className={styles.message__content}>
          <header className={styles.message__title}>
            <Status online={conversationStatus} />
            <h3>{name}</h3>
            <span>{date}</span>
          </header>
          <p className={styles.message__text}>
            <b style={{ fontWeight: 500 }}>{senderId === id ? "You: " : ""}</b>
            {plainContent}
          </p>
        </div>
      </article>
    </Link>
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
