"use client";

import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import { useCallback } from "react";

import styles from "./page.module.scss";
import useSwipe from "library/swipeable";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useParams, useSearchParams } from "next/navigation";
import { useQuery } from "@apollo/client";
import { GET_CHAT_INFO } from "@graphql/direct-message.graphql";
import { ChatFragment } from "@type/graphql";
import imagePaths from "configs/images";
import AvatarGrid from "@atomic/atoms/Avatar/AvatarGrid.component";

const DirectMessage = () => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();
  const { profile, tenant } = useParams<{ profile: string; tenant: string }>();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  const { data } = useQuery(GET_CHAT_INFO, {
    variables: {
      chatId: profile,
    },
  });
  console.log(data);

  console.log(data?.getAChatInfo.userList);

  return (
    <div style={getCenterWidth(left, right, isMd)} {...centerPanel}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          <ThreadHeader
            users={data?.getAChatInfo.userList || []}
            memberName={data?.getAChatInfo.chatUserName!}
          />
          <MessageThread />
        </div>
      </div>
    </div>
  );
};

export default DirectMessage;
