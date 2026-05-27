"use client";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./page.module.scss";
import useSwipe from "library/swipeable";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import { useSpace } from "context/Space.context";
import Categories from "@atomic/organism/Threads/partials/Categories.component";
import Contents from "@atomic/organism/Threads/partials/Contents.component";
import { useCalculateCenterPanelWidth } from "hooks/interface/useCalculateCenterPanelWidth";

const ThreadView = () => {
  const params = useParams() as Params;
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { closePanel, openPanel } = usePanel();
  const { centerPanelSwipe, centerPanelWidth } = useCalculateCenterPanelWidth();
  const { space } = useSpace();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE);
  const mediaId = searchParams.get(SearchParams.MEDIA_ID) ?? "";
  return (
    <div style={centerPanelWidth} {...centerPanelSwipe}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          <ThreadHeader memberName="" />
          <Categories />
          {type === "CONTENTS" ? (
            <Contents />
          ) : (
            <SpaceThread key="Thread" setShowBanner={() => {}} />
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreadView;
