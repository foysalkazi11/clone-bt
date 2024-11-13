"use client";
import React from "react";
import styles from "./ScheduleMeetup.module.scss";
import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import { MeetupPanel } from "../../page";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import Schedule from "./partials/schedule/Schedule.component";
import Invite from "@atomic/organism/invite/Invite.component";
import { SPACE_USER_TYPE } from "data/users";

const menu = ["Details", "Invites"] as const;

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
};

const ScheduleMeetup = ({ changePanel = () => {} }: ScheduleMeetupProps) => {
  const [toggler, setToggler] = React.useState(true);
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Details");

  const handleInviteUser = (value: any) => {
    console.log(value);
  };

  return (
    <div className={styles.meetups}>
      <MeetupHeader
        title="Schedule Meetup"
        onBack={() => changePanel("meetup")}
      />
      <div className={styles.meetups__content}>
        <TabMenu
          menus={menu}
          value={tabValue}
          setTabValue={setTabValue}
          variant="outlined"
          size="large"
          fluid={true}
        >
          <TabContent id="Details" value={tabValue}>
            <Schedule changePanel={changePanel} />
          </TabContent>
          <TabContent id="Invites" value={tabValue}>
            <Invite
              handleInviteSubmit={handleInviteUser}
              // role={SPACE_USER_TYPE}
            />
          </TabContent>
        </TabMenu>
        {/*         
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Details"
          rightToggleHeading="Invites"
          headingStyle={{
            padding: "15px 5px",
          }}
        /> */}
      </div>
    </div>
  );
};

export default ScheduleMeetup;
