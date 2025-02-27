"use client";
import React, { useEffect } from "react";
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
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import NotionEmbed from "@atomic/templates/notionCenter/page";
import GoogleDrive from "@atomic/templates/googleDriveCenter/page";
import { useParams, usePathname } from "next/navigation";
import AppsView from "./partials/appsView/AppsView.component";

const MeetupLayout = (props: PageProps) => {
  const { userMeetupStatus } = useMeetupContext();
  const { toolbarPosition } = useMeetupLayout();
  const viewStatus = props?.searchParams["viewStatus"];
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle, closePanel, openPanel } = usePanel();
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
    <main
      style={getCenterWidthForMeetup(left, right, isMd, isLg)}
      className={styles.meetup}
    >
      {toolbarPosition === "Show - Hide" && <Toolbar />}
      {toolbarPosition === "Dock Top" && <Toolbar />}

      <MeetHome />
      {toolbarPosition === "Dock Bottom" && <Toolbar />}
      <IdleReminder />
      <EdnReminder />
      <AcceptOrRejectGuestRequestReminder />

      <AppsView
        pageProps={props}
        pathName={pathName}
        // NotionEmbed={NotionEmbed}
        // GoogleDrive={GoogleDrive}
      />
    </main>
  );
};

export default MeetupLayout;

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
