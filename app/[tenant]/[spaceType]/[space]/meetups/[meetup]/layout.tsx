"use client";
import React, { Fragment, useMemo, useState } from "react";
import styles from "./page.module.scss";
import Toolbar from "./partials/tools/Toolbar.component";
import { faBook } from "@fortawesome/pro-regular-svg-icons";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import MeetupMenu from "./partials/meetupMenu/MeetupMenu.component";
import MeetupHeader from "./partials/header/MeetupHeader.component";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import Panel from "@atomic/molecules/Panel/Panel.component";
import { LIBRARY_MENU_FOR_MEETUP, SETTINGS_MENU_FOR_MEETUP } from "data/menu";

const MeetupLayout = ({ children }: any) => {
  const params = useParams();
  const searchParams = useSearchParams();
  const { tenant = "", spaceType = "", space = "", meetup = "" } = params;
  const [isOpenMeetupPanel, setIsOpenMeetupPanel] = useState<boolean>(false);

  // toggle filter panel
  const toggleMeetupPanel = () => {
    setIsOpenMeetupPanel(!isOpenMeetupPanel);
  };

  const pathname = usePathname();
  const [icon, activeMenu] = useMemo(() => {
    const splitMenu = pathname?.split(`/`);
    const activeMenu = splitMenu[splitMenu.length - 1];
    // const isSettingsMenu = pathname.includes("/settings");
    const menulist = SETTINGS_MENU_FOR_MEETUP.concat(LIBRARY_MENU_FOR_MEETUP);

    const icon = menulist.find((item) => item.link === activeMenu)?.icon;
    return [icon, activeMenu];
  }, [pathname]);

  return (
    <Fragment>
      <MeetupHeader
        tenant={tenant as string}
        breadcrumbMenu={["30 Day Blending Challenge", "Season 3"]}
      />
      <AbsolutePanelPanel
        open={isOpenMeetupPanel}
        onToggle={toggleMeetupPanel}
        onOpen={() => setIsOpenMeetupPanel(true)}
        direction="left"
        always={true}
        icon={faBook}
      >
        <MeetupMenu activeMenu={activeMenu} />
      </AbsolutePanelPanel>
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
          icon={icon}
          //   onToggle={() =>
          //     dispatch({
          //       type: "TOGGLE_PANEL",
          //       payload: "right",
          //     })
          //   }
        >
          <div className={styles.childrenContainer}>{children}</div>
        </Panel>
      </div>
    </Fragment>
  );
};

export default MeetupLayout;
