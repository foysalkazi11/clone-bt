"use client";

import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./template.module.scss";
import useSwipe from "library/swipeable";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useParams, useSearchParams } from "next/navigation";
import imagePaths from "configs/images";

const DirectMessage = () => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();
  const { profile, tenant } = useParams<{ profile: string; tenant: string }>();

  const searchParams = useSearchParams();
  const memberName = searchParams.get(SearchParams.MEMBER_NAME) ?? "";

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  // const { data } = useQuery(GET_USER_NAME, {
  //   variables: {
  //     userId: profile,
  //   },
  // });

  return (
    <div style={getCenterWidth(left, right, isMd)} {...centerPanel}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          <ThreadHeader
            avatar={imagePaths.profile(tenant, profile, "avatar", true)}
            memberName={memberName}
          />
          <MessageThread />
        </div>
      </div>
    </div>
  );
};

export default DirectMessage;
