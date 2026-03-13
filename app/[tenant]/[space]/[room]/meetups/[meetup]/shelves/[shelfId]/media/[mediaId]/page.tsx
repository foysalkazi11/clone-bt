"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import MediaDetails from "@atomic/pages/archive/details/page";
import { faFolders } from "@fortawesome/pro-regular-svg-icons";
import { faFolders as faFoldersSolid } from "@fortawesome/pro-regular-svg-icons";
import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";

const MediaPage = (props: AppPageProps) => {
  const { right, left, toggle } = usePanel();
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });
  return (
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
        <MediaDetails {...props} />
      </div>
    </Panel>
  );
};

export default MediaPage;
