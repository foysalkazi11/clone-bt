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
import { useParams, usePathname } from "next/navigation";

const MeetupLayout = (props: PageProps) => {
  const { userMeetupStatus } = useMeetupContext();
  const { toolbarPosition } = useMeetupLayout();
  const viewStatus = props?.searchParams["viewStatus"];
  const isMd = useMediaQuery("md");
  const isLg = useMediaQuery("lg");
  const { left, right, toggle, closePanel, openPanel } = usePanel();
  const modal = useModal();
  const params = useParams();
  const pathName = usePathname();
  console.log(pathName);


  const catchAll = props?.params?.catchAll;
  const isGoogleDrive = catchAll === "apps/google-drive";
  const isNotion = catchAll === "apps/notion";
  // "apps/google-drive"
  // "apps/google-drive"
  useEffect(() => {
    closePanel("left");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (isGoogleDrive || isNotion) {
      modal.onShow(null);
    }
  }, [isGoogleDrive, isNotion, modal]);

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
      {/* <Modal show={modal?.show} hideModal={modal?.onHide}>
        {isNotion && <NotionEmbed {...props} />}
      </Modal> */}
    </main>
  );
};

export default MeetupLayout;
