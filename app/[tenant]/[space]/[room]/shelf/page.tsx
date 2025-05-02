"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import dynamic from "next/dynamic";
import Discovery from "@atomic/pages/shelves/partials/Discovery";
import MediaList from "@atomic/pages/shelves/partials/MediaList";
import { faFolders } from "@fortawesome/pro-regular-svg-icons";
import { faFolders as faFoldersSolid } from "@fortawesome/pro-regular-svg-icons";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useSwipe from "library/swipeable";
import { Fragment } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";

const ShelfDiscovery = (props: PageProps) => {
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

  return (
    <Fragment>
      <main
        style={getCenterWidth(left, right, isMd, isLg)}
        className="bg-white border border-bor-regular h-full max-h-[calc(100vh-60px)]"
        {...centerPanel}
      >
        <MediaList {...props} />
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
          <Discovery />
        </div>
      </Panel>
    </Fragment>
  );
};

export default ShelfDiscovery;
