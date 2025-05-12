"use client";
import React from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/Toolbar.component";
import MeetHome from "./partials/meetHome/MeetHome.component";
import { usePanel } from "context/Panel.context";
import { useMeetupContext } from "context/Meetup.context";
import MeetupLanding from "./partials/meetupLanding/MeetupLanding.component";
import { useMeetupLayout } from "./layout";
import IdleReminder from "./partials/idleReminder/IdleReminder.component";
import EdnReminder from "./partials/endReminder/EndReminder.component";
import GroupStream from "app/[tenant]/[space]/[room]/meetups/[meetup]/stream/partials/groupStrem/GroupStream.component";
import AcceptOrRejectGuestRequestReminder from "./partials/acceptOrRejectGuestRequest/AcceptOrRejectGuestRequest.component";
import getCenterWidth, {
  getCenterWidthForMeetup,
} from "utils/ui/getCenterWidth";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { usePathname, useRouter } from "next/navigation";
import AppsView from "./partials/appsView/AppsView.component";
import useSwipe from "library/swipeable";

const MeetupLayout = (props: PageProps) => {
  const { userMeetupStatus } = useMeetupContext();
  const { toolbarPosition, isArchivePage, isShelfDetailsPage } =
    useMeetupLayout();
  const viewStatus = props?.searchParams["viewStatus"];
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle, closePanel, openPanel } = usePanel();
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const pathName = usePathname();
  const isMeetupHide = React.useMemo(
    () => isArchivePage || isShelfDetailsPage,
    [isArchivePage, isShelfDetailsPage],
  );
  if (viewStatus === "past") {
    return (
      <main className={styles.thread}>
        <div className={styles.thread__container}>
          <GroupStream />
        </div>
      </main>
    );
  }

  if (!userMeetupStatus.isPreviewed) return <MeetupLanding />;

  return (
    <div
      style={getCenterWidthForMeetup(left, right, isMd, isLg)}
      {...centerPanel}
      className={`${styles.meetup} ${isMeetupHide && "!pt-0"}`}
    >
      <div className={` ${isMeetupHide && "!h-0 !overflow-hidden"}`}>
        {!isMeetupHide && toolbarPosition === "Show - Hide" && <Toolbar />}
        {!isMeetupHide && toolbarPosition === "Dock Top" && <Toolbar />}

        <MeetHome />
        {!isMeetupHide && toolbarPosition === "Dock Bottom" && <Toolbar />}
        <IdleReminder />
        <EdnReminder />
        <AcceptOrRejectGuestRequestReminder />

        <AppsView
          pageProps={props}
          pathName={pathName}
          // NotionEmbed={NotionEmbed}
          // GoogleDrive={GoogleDrive}
        />
      </div>
      {isArchivePage && <ShelfPageContent pageProps={props} />}
      {isShelfDetailsPage && <ShelfDetailsContent pageProps={props} />}
    </div>
  );
};

export default MeetupLayout;

import MediaList from "@atomic/pages/shelves/partials/MediaList";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";

const ShelfPageContent = ({ pageProps }: { pageProps: PageProps }) => {
  return (
    <main className="bg-[var(--background-light)] border border-bor-regular border-t-0 h-full max-h-[calc(100vh-60px)]">
      <MediaList {...pageProps} />
    </main>
  );
};
const ShelfDetailsContent = ({ pageProps }: { pageProps: PageProps }) => {
  const pathName = usePathname();
  const shelvesId = pathName.match(/\/shelves\/([^/]+)/)?.[1];
  const mediaId = pathName.match(/\/media\/([^/]+)/)?.[1];

  const { data } = useGetAMediaData(mediaId || "");
  const router = useRouter();
  return (
    <main className="bg-[var(--background-light)] border border-bor-regular border-t-0 h-full max-h-[calc(100vh-60px)] relative overflow-hidden">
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
        onHide={() => router.back()}
      />
    </main>
  );
};

// import NotionEmbed from "@atomic/templates/notionCenter/page";
// import GoogleDrive from "@atomic/templates/googleDriveCenter/page";
// import MeetupLayout from "./partials/meetupLayout/MeetupLayout.component";

// export default function Page(props: PageProps) {
//   return (
//     <MeetupLayout
//       pageProps={props}
//       // NotionEmbed={NotionEmbed}
//       GoogleDrive={GoogleDrive}
//     />
//   );
// }
