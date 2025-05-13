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
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import AppsView from "./partials/appsView/AppsView.component";
import useSwipe from "library/swipeable";
import MediaList from "@atomic/pages/shelves/partials/MediaList";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import GoogleDrive from "@atomic/templates/googleDriveCenter/page";
import { NotionEmbedProps } from "@atomic/templates/notionCenter/page";
import dynamic from "next/dynamic";

// Dynamically import NotionEmbed with no SSR
const DynamicNotionEmbed = dynamic(
  () => import("@atomic/templates/notionCenter/page"),
  { ssr: false },
);

const MeetupLayout = (props: PageProps) => {
  const { userMeetupStatus } = useMeetupContext();
  const {
    toolbarPosition,
    isArchivePage,
    isShelfDetailsPage,
    isGoogleDrivePage,
    isMeetupHide,
  } = useMeetupLayout();
  const viewStatus = props?.searchParams["viewStatus"];
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle, closePanel, openPanel } = usePanel();
  const centerPanel = useSwipe({
    onSwipedLeft: () => toggle("right"),
    onSwipedRight: () => toggle("left"),
  });
  const pathName = usePathname();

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
      <ToolBarWrapper>
        <MeetupPage />

        {isMeetupHide && <Pages pageProps={props} />}
      </ToolBarWrapper>
    </div>
  );
};

export default MeetupLayout;

const MeetupPage = () => {
  const { isMeetupHide } = useMeetupLayout();
  return (
    <div className={` ${isMeetupHide && "!h-0 !overflow-hidden"}`}>
      <MeetHome />

      <IdleReminder />
      <EdnReminder />
      <AcceptOrRejectGuestRequestReminder />
    </div>
  );
};

const Pages = ({ pageProps }: { pageProps: PageProps }) => {
  const {
    toolbarPosition,
    isMeetupHide,
    isArchivePage,
    isGoogleDrivePage,
    isNotionPage,
    isShelfDetailsPage,
  } = useMeetupLayout();
  const searchParams = useSearchParams();
  const workspace = searchParams.get("workspace");
  const page = searchParams.get("page");

  const notionProps: NotionEmbedProps = {
    searchParams: {
      workspace: workspace || "",
      page: page || "",
    },
  };

  return (
    <main
      className={`bg-[var(--background-light)] border border-bor-regular border-t-0 h-full max-h-[calc(100vh-var(--header))] relative overflow-hidden`}
    >
      {isArchivePage && <MediaList {...pageProps} />}
      {isShelfDetailsPage && <ShelfDetailsContent />}
      {isGoogleDrivePage && <GoogleDrive {...pageProps} />}
      {isNotionPage && <DynamicNotionEmbed {...notionProps} />}
    </main>
  );
};

const ToolBarWrapper = ({ children }: { children: React.ReactNode }) => {
  const { toolbarPosition, isMeetupHide } = useMeetupLayout();
  return (
    <>
      {(toolbarPosition === "Show - Hide" || isMeetupHide) && <Toolbar />}
      {!isMeetupHide && toolbarPosition === "Dock Top" && <Toolbar />}
      {children}
      {!isMeetupHide && toolbarPosition === "Dock Bottom" && <Toolbar />}
    </>
  );
};

const ShelfDetailsContent = () => {
  const pathName = usePathname();
  const shelvesId = pathName.match(/\/shelves\/([^/]+)/)?.[1];
  const mediaId = pathName.match(/\/media\/([^/]+)/)?.[1];

  const { data } = useGetAMediaData(mediaId || "");
  const router = useRouter();

  if (!data?.getAMediaVersionData.mediaInfo) {
    return null;
  }

  return (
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
