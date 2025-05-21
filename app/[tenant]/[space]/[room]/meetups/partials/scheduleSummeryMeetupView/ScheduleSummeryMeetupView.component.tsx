import React from "react";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { MeetupPanel } from "../../page";
import { TabMenu, TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Schedule from "../scheduleMeetup/partials/schedule/Schedule.component";
import MeetingDetails from "./partials/meetingDetails/MeetingDetails.component";
import { useQuery } from "@apollo/client";
import { GET_A_SCHEDULE_MEETUP_DETAILS_VIEW } from "@graphql/meetup.graphql";
import styles from "./ScheduleMeetupSummeryView.module.scss";
import MeetingInviteList from "./partials/meetingInvitationList/MeetingInviteList.component";
import { BasicMeetup } from "@type/graphql";

type ScheduleSummeryMeetupViewProps = {
  changePanel?: (panel: MeetupPanel) => void;
  editMeetupId?: string;
  updateEditMeetupId?: (meetupId: string) => void;
};

const menu = [
  { menu: "Details" as const, disable: false },
  { menu: "Invites" as const, disable: false },
];
const ScheduleSummeryMeetupView = ({
  changePanel = () => {},
  editMeetupId = "",
  updateEditMeetupId = () => {},
}: ScheduleSummeryMeetupViewProps) => {
  const [tabValue, setTabValue] = React.useState("Details");
  const { data } = useQuery(GET_A_SCHEDULE_MEETUP_DETAILS_VIEW, {
    variables: { meetId: editMeetupId },
    skip: !editMeetupId,
  });

  return (
    <div>
      <Actionbar
        title="Schedule Meetup"
        onCustomBack={() => changePanel("meetup")}
      />
      <div className={styles.summaryViewContainer}>
        <TabMenu
          menus={menu}
          value={tabValue}
          setTabValue={setTabValue}
          variant="outlined"
          size="large"
          fluid={true}
        >
          <TabContent id="Details" value={tabValue}>
            <TabContent id="Details" value={tabValue}>
              <MeetingDetails meeting={data?.getAMeetInfo as BasicMeetup} />
            </TabContent>
          </TabContent>

          <TabContent id="Invites" value={tabValue}>
            <MeetingInviteList
              getAMeetInfo={data?.getAMeetInfo as BasicMeetup}
              // role={SPACE_USER_TYPE}
            />
          </TabContent>
        </TabMenu>
      </div>
    </div>
  );
};

export default ScheduleSummeryMeetupView;
