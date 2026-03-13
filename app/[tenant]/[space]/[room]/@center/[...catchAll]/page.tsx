"use client";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React, { Fragment, useEffect, use, useState } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./page.module.scss";
import useSwipe from "library/swipeable";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { usePathname, useRouter } from "next/navigation";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import { useSpace } from "context/Space.context";
import Picture from "@atomic/atoms/Picture.component";
import { useRoom } from "context/Room.context";
import Categories from "@atomic/organism/Threads/partials/Categories.component";
import Contents from "@atomic/organism/Threads/partials/Contents.component";
import { useCalculateCenterPanelWidth } from "hooks/interface/useCalculateCenterPanelWidth";
import { SpaceType } from "@type/graphql";
import EventCenterPanel from "partials/pages/event-interior/EventCenterPanel";

const ThreadView = (props: AppPageProps) => {
  const params = props.params instanceof Promise ? use(props.params ?? EMPTY_PARAMS_PROMISE) : ((props.params ?? {}) as unknown as Params);
  const searchParams = props.searchParams instanceof Promise ? use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE) : ((props.searchParams ?? {}) as unknown as Record<string, string>);
  const { closePanel, openPanel } = usePanel();
  const { centerPanelSwipe, centerPanelWidth } = useCalculateCenterPanelWidth();
  const { space } = useSpace();
  const { isRoom, discoveryImage } = useRoom();
  const type = searchParams[SearchParams.MESSAGE_TYPE];
  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;
  const [showBanner, setShowBanner] = useState(true);
  const isEventSpace = space.spaceType === SpaceType.Event;

  const banner = React.useMemo(() => {
    let url = "";
    if (!isRoom) {
      url = space.banner || "";
    } else if (isRoom) {
      url = discoveryImage || "";
    }
    return url;
  }, [discoveryImage, isRoom, space.banner]);

  if (isEventSpace) {
    return (
      <div style={centerPanelWidth} {...centerPanelSwipe}>
        <EventCenterPanel />
      </div>
    );
  }

  return (
    <div style={centerPanelWidth} {...centerPanelSwipe}>
      <div className={styles.thread}>
        <div className={styles.thread__container}>
          <ThreadHeader memberName="" />
          <Categories />
          {type === "CONTENTS" ? (
            <Contents />
          ) : (
            <Fragment>
              {banner && showBanner && (
                <div
                  className="relative h-[300px] bg-cover bg-center transition-all duration-1000 flex-shrink-0"
                  style={{
                    backgroundImage: `url(${banner})`,
                  }}
                />
              )}
              {/* <div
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
                /> */}

              <SpaceThread key="Thread" setShowBanner={setShowBanner} />
            </Fragment>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreadView;
