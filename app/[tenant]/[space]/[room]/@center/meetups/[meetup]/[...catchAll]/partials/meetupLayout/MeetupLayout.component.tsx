"use client";
import React, { ComponentType, useEffect, use } from "react";
import { EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import Toolbar from "../Toolbar.component";
import MeetHome from "../meetHome/MeetHome.component";
import { usePanel } from "context/Panel.context";
import { useMeetupContext } from "context/Meetup.context";
import MeetupLanding from "../meetupLanding/MeetupLanding.component";
import IdleReminder from "../idleReminder/IdleReminder.component";
import EdnReminder from "../endReminder/EndReminder.component";
import GroupStream from "app/[tenant]/[space]/[room]/meetups/[meetup]/stream/partials/groupStrem/GroupStream.component";
import AcceptOrRejectGuestRequestReminder from "../acceptOrRejectGuestRequest/AcceptOrRejectGuestRequest.component";
import getCenterWidth, {
  getCenterWidthForMeetup,
} from "utils/ui/getCenterWidth";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import { useParams, usePathname } from "next/navigation";
import AppsView from "../appsView/AppsView.component";
import { useMeetupLayout } from "../../layout";

type MeetupLayoutProps = {
  pageProps: AppPageProps;
  //   NotionEmbed: ComponentType<any>;
  GoogleDrive: ComponentType<any>;
};

// Add this server component wrapper:
function ServerComponentWrapper({
  Component,
  pageProps,
}: {
  Component: React.ComponentType<any>;
  pageProps: any;
}) {
  return <Component {...pageProps} />;
}

const MeetupLayout = ({
  pageProps,
  GoogleDrive,
}: MeetupLayoutProps) => {
  const { userMeetupStatus } = useMeetupContext();
  const { toolbarPosition } = useMeetupLayout();
  const searchParams = use(pageProps?.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE) as Record<string, string | string[] | undefined>;
  const viewStatus = searchParams["viewStatus"];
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
        pageProps={pageProps}
        pathName={pathName}
        // NotionEmbed={(props) => (
        //   <ServerComponentWrapper Component={NotionEmbed} pageProps={props} />
        // )}
        // GoogleDrive={(props) => (
        //   <ServerComponentWrapper Component={GoogleDrive} pageProps={props} />
        // )}
      />
    </main>
  );
};

export default MeetupLayout;
