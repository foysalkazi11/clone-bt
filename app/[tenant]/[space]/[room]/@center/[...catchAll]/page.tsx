"use client";

import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React, { useEffect } from "react";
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
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle, closePanel, openPanel } = usePanel();
  const pathname = usePathname();
  const router = useRouter();

  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;
  const { data } = useGetAMediaData(mediaId);

  useEffect(() => {
    if (mediaId) {
      closePanel("left");
    }
    return () => {
      openPanel("left");
    };
  }, [closePanel, mediaId, openPanel]);

  // if (pathname.includes("/settings")) {
  //   return null;
  // }

  return (
    <div style={getCenterWidth(left, right, isMd, isLg)} {...centerPanel}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          {mediaId ? (
            <EmbedViewer
              content={{
                ...data?.getAMediaVersionData.mediaInfo!,
                contentFrom: "archive",
                versionId: data?.getAMediaVersionData._id!,
                // mediaId: mediaId // Commented out to avoid error
              }}
              contentFrom="archive"
              // mediaId={mediaId} // Commented out to avoid error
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
