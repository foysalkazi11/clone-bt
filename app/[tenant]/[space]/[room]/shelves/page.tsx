"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import dynamic from "next/dynamic";
import Discovery from "@atomic/pages/shelves/partials/Filter";
import MediaList from "@atomic/pages/shelves/partials/MediaList";
import { faFolders } from "@fortawesome/pro-regular-svg-icons";
import { faFolders as faFoldersSolid } from "@fortawesome/pro-regular-svg-icons";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useSwipe from "library/swipeable";
import { Fragment, useState } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

const MediaDetails = dynamic(
  () => import("@atomic/pages/archive/details/page"),
  {
    ssr: false,
  },
);

const ShelfDiscovery = (props: AppPageProps) => {
  const { right, left, toggle } = usePanel();
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });

  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });

  const [showComments, setShowComments] = useState<{
    shelfId: string;
    mediaId: string;
    defaultPanel: string;
  } | null>(null);

  return (
    <Fragment>
      <main
        style={getCenterWidth(left, right, isMd, isLg)}
        className="bg-white border border-bor-regular h-full max-h-[calc(100vh-60px)]"
        {...centerPanel}
      >
        <MediaList
          {...props}
          onShowComments={(shelfId, mediaId) =>
            setShowComments({ shelfId, mediaId, defaultPanel: "comments" })
          }
        />
      </main>
      <Panel
        always
        open={right}
        width={right ? "33%" : "0%"}
        icon={faFolders}
        iconSolid={faFoldersSolid}
        direction="right"
        onToggle={() => toggle("right")}
      >
        <div
          className="h-full w-full overflow-auto scrollbar scrollbar-1"
          {...rightPanel}
        >
          {showComments ? (
            <MediaDetails searchParams={Promise.resolve(showComments)} params={props.params ?? Promise.resolve({})} />
          ) : (
            <Discovery />
          )}
        </div>
      </Panel>
    </Fragment>
  );
};

export default ShelfDiscovery;
