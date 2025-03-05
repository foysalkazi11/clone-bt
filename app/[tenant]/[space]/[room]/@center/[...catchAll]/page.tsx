"use client";

import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React, { Fragment, useEffect } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./page.module.scss";
import useSwipe from "library/swipeable";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { usePathname, useRouter } from "next/navigation";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import { useSpace } from "context/Space.context";
import Picture from "@atomic/atoms/Picture.component";
import { useRoom } from "context/Room.context";

const ThreadView = ({ params, searchParams }: PageProps) => {
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle, closePanel, openPanel } = usePanel();
  const pathname = usePathname();
  const router = useRouter();
  const { space } = useSpace();
  const { isRoom, discoveryImage } = useRoom();
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;
  const { data } = useGetAMediaData(mediaId);

  useEffect(() => {
    if (mediaId) {
      closePanel("left");
      return () => {
        openPanel("left");
      };
    }
  }, [closePanel, mediaId, openPanel]);

  const banner = React.useMemo(() => {
    let url = "";
    if (!isRoom) {
      url = space.banner || "";
    } else if (isRoom) {
      url = discoveryImage || "";
    }
    return url;
  }, [discoveryImage, isRoom, space.banner]);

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
            <Fragment>
              <ThreadHeader memberName="" />
              <div className={styles.feed__imageBox}>
                <div
                  className={styles.feed__imageBlurBox}
                  style={{
                    backgroundImage: `url(${banner})`,
                  }}
                />

                <Picture
                  src={banner}
                  alt="Hero Image"
                  className={styles.feed__hero}
                  onLoads={(img) => {
                    if (img) {
                      img.src = banner;
                      img.style.display = "block";
                    }
                  }}
                  onErrors={(img) => {
                    if (img) {
                      img.style.display = "none";
                    }
                  }}
                />
              </div>

              <SpaceThread key="Thread" />
            </Fragment>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreadView;
