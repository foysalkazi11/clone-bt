"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/tools/Toolbar.component";
import { faBook } from "@fortawesome/pro-regular-svg-icons";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import MeetupMenu from "./partials/meetupMenu/MeetupMenu.component";
import MeetupHeader from "./partials/header/MeetupHeader.component";
import { useParams } from "next/navigation";
import Panel from "@atomic/molecules/Panel/Panel.component";

const SingleMeetup = ({ children }: any) => {
  const params = useParams();

  const { tenant = "", spaceType = "", space = "", meetupId = "" } = params;
  const [isOpenMeetupPanel, setIsOpenMeetupPanel] = useState<boolean>(false);

  // toggle filter panel
  const toggleMeetupPanel = () => {
    setIsOpenMeetupPanel(!isOpenMeetupPanel);
  };

  return (
    <Fragment>
      <MeetupHeader
        tenant={tenant as string}
        breadcrumbMenu={["30 Day Blending Challenge", "Season 3"]}
      />
      <div className="flex">
        <div className={styles.meetupContainer}>
          <div className={styles.meetupContainer__meetup}>
            <Toolbar />
          </div>
        </div>
        <Panel
          width={"33%"}
          always
          direction="right"
          open={true}
          //   icon={icon}
          //   onToggle={() =>
          //     dispatch({
          //       type: "TOGGLE_PANEL",
          //       payload: "right",
          //     })
          //   }
        >
          <div style={{ height: "100%" }}>{children}</div>
        </Panel>
      </div>

      <AbsolutePanelPanel
        open={isOpenMeetupPanel}
        onToggle={toggleMeetupPanel}
        onOpen={() => setIsOpenMeetupPanel(true)}
        direction="left"
        always={true}
        icon={faBook}
      >
        <MeetupMenu />
      </AbsolutePanelPanel>
    </Fragment>
  );
};

export default SingleMeetup;
