"use client";
import React, { use } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import Toolbar from "./partials/Toolbar.component";
import MeetHome from "./partials/meetHome/MeetHome.component";
import { useMeetupContext } from "context/Meetup.context";
import MeetupLanding from "./partials/meetupLanding/MeetupLanding.component";
import { useMeetupLayout } from "./layout";
import IdleReminder from "./partials/idleReminder/IdleReminder.component";
import EdnReminder from "./partials/endReminder/EndReminder.component";
import GroupStream from "app/[tenant]/[space]/[room]/meetups/[meetup]/stream/partials/groupStrem/GroupStream.component";
import AcceptOrRejectGuestRequestReminder from "./partials/acceptOrRejectGuestRequest/AcceptOrRejectGuestRequest.component";
import ClientWrapper from "./partials/ClientWrapper";
import ClientPages from "./partials/ClientPages";
import Recording from "./partials/recording/Recording.component";
import { RecordingProvider } from "./partials/recording/RecordingProvider.component";

const MeetupIndexPage = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE) as Record<string, string | string[] | undefined>;
  const { userMeetupStatus } = useMeetupContext();
  const { toolbarPosition, isMeetupHide, isNotionPage } = useMeetupLayout();
  const viewStatus = searchParams["viewStatus"];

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
    <ClientWrapper isMeetupHide={isMeetupHide}>
      <RecordingProvider>
        <ToolBarWrapper>
          <MeetupPage />
          {isMeetupHide && <ClientPages pageProps={{ ...props, params: Promise.resolve(params), searchParams: Promise.resolve(searchParams) }} />}
        </ToolBarWrapper>
      </RecordingProvider>
    </ClientWrapper>
  );
};

const MeetupPage = () => {
  const { isMeetupHide } = useMeetupLayout();
  return (
    <div className={` ${isMeetupHide && "!h-0 !overflow-hidden"}`}>
      <MeetHome />
      <IdleReminder />
      <EdnReminder />
      <AcceptOrRejectGuestRequestReminder />
      <Recording />
    </div>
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

export default MeetupIndexPage;

// export default function Page(props: AppPageProps) {
//   return <ClientMeetupLayout {...props} />;
// }
