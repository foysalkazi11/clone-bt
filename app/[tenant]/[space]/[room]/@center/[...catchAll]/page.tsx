"use client";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import React, { Fragment, useEffect, useState } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

import styles from "./page.module.scss";
import useSwipe from "library/swipeable";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import { useSpace } from "context/Space.context";
import Picture from "@atomic/atoms/Picture.component";
import { useRoom } from "context/Room.context";
import Categories from "@atomic/organism/Threads/partials/Categories.component";
import Contents from "@atomic/organism/Threads/partials/Contents.component";
import { useCalculateCenterPanelWidth } from "hooks/interface/useCalculateCenterPanelWidth";
import { SpaceType } from "@type/graphql";
import CommunityCenterPanel from "partials/pages/community/CommunityCenterPanel";
import CommunityTopSection from "partials/pages/community/CommunityTopSection";

const ThreadView = () => {
  const params = useParams() as Params;
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { closePanel, openPanel } = usePanel();
  const { centerPanelSwipe, centerPanelWidth } = useCalculateCenterPanelWidth();
  const { space } = useSpace();
  const { isRoom, discoveryImage } = useRoom();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE);
  const mediaId = searchParams.get(SearchParams.MEDIA_ID) ?? "";
  const [showBanner, setShowBanner] = useState(true);
  const isCommunitySpace = space.spaceType?.toUpperCase() === SpaceType.Community;

  const banner = React.useMemo(() => {
    let url = "";
    if (!isRoom) {
      url = space.banner || "";
    } else if (isRoom) {
      url = discoveryImage || "";
    }
    return url;
  }, [discoveryImage, isRoom, space.banner]);

  if (isCommunitySpace) {
    return (
      <div style={centerPanelWidth} {...centerPanelSwipe} className={styles.communityCenter}>
        <CommunityTopSection showBanner={showBanner} />
        <CommunityCenterPanel setShowBanner={setShowBanner} />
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
