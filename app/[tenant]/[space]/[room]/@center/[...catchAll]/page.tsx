"use client";

import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./page.module.scss";
import useSwipe from "library/swipeable";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { usePathname, useRouter } from "next/navigation";

const ThreadView = ({
  searchParams,
}: {
  searchParams: { [key in SearchParams]: string };
}) => {
  const router = useRouter();
  const isMd = useMediaQuery("md");
  const { left, right, toggle } = usePanel();
  const pathname = usePathname();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;
  const { data } = useGetAMediaData(mediaId);

  return (
    <div style={getCenterWidth(left, right, isMd)} {...centerPanel}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          {mediaId ? (
            <EmbedViewer
              content={{ ...data?.getAMediaData!, contentFrom: "archive" }}
              contentFrom="archive"
              show={false}
              onShow={() => {}}
              onHide={() => router.replace(pathname)}
            />
          ) : (
            <SpaceThread key="Thread" />
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreadView;
