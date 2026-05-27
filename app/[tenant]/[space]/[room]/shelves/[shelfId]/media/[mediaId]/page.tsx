"use client";
import Panel from "@atomic/molecules/Panel/Panel.component";
import MediaDetails from "@atomic/pages/archive/details/page";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { faFolders } from "@fortawesome/pro-regular-svg-icons";
import { faFolders as faFoldersSolid } from "@fortawesome/pro-regular-svg-icons";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useSwipe from "library/swipeable";
import React, { Fragment } from "react";
import getCenterWidth from "utils/ui/getCenterWidth";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const MediaPage = () => {
  const router = useRouter();
  const params = useParams() as Params & { shelfId: string; mediaId: string };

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
  const navigate = useNavigation();

  const { data } = useGetAMediaData(params.mediaId);
  return (
    <Fragment>
      <main
        style={getCenterWidth(left, right, isMd, isLg)}
        className="bg-white border border-bor-regular  relative overflow-hidden"
        {...centerPanel}
      >
        <EmbedViewer
          content={{
            ...data?.mediaInfo!,
            contentFrom: "archive",
            versionId: data?._id!,
            // mediaId: mediaId // Commented out to avoid error
          }}
          contentFrom="archive"
          // mediaId={mediaId} // Commented out to avoid error
          show={false}
          onShow={() => {}}
          onHide={() =>
            router.push(
              navigate.toSpace({
                page: routes.library.shelves,
                keepContext: true,
              }),
            )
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
          <MediaDetails />
        </div>
      </Panel>
    </Fragment>
  );
};

export default MediaPage;
