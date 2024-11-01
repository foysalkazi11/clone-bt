"use client";

import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./page.module.scss";
import useSwipe from "library/swipeable";
import MessageThread from "@atomic/templates/messages/thread/Thread.template";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useSearchParams } from "next/navigation";
import imagePaths from "configs/images";

const DirectMessage = ({ params }: PageProps) => {
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();
  const { tenant, profile } = params; // profile id and tenant id are passed as params in the URL path.

  const searchParams = useSearchParams();
  const memberName = searchParams.get(SearchParams.MEMBER_NAME) ?? "";

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  return (
    <div style={getCenterWidth(left, right, isMd)} {...centerPanel}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          {/* <ThreadHeader
            avatar={imagePaths.profile(tenant, profile, "avatar", true)}
            memberName={memberName}
          /> */}
          <MessageThread />
        </div>
      </div>
    </div>
  );
};

export default DirectMessage;
