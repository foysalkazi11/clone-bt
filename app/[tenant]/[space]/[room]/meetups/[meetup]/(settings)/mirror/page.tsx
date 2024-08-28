"use client";
import React from "react";
import styles from "./page.module.scss";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import Mirror from "./partials/meetupMirror/Mirror.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";

type MeetupPanel = "meetup" | "schedule" | "mirror";

const menu = ["Mirror", "Peek"] as const;

const meetupDetailsSchema = z.object({
  meetupName: z.string(),
  description: z.string().nullable(),
  date: z.string().nullable(),
  time: z.string().nullable(),
  duration: z.number().nullable(),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  meetupName: "",
  description: "",
  date: "",
  time: "",
  duration: 0,
};

const MeetupMirrorPage = () => {
  const [toggler, setToggler] = React.useState(true);
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Mirror");

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  return (
    <React.Fragment>
      <Actionbar title="Meetup Mirror" />

      <div className={styles.meetupMirrorContainer}>
        <TabMenu
          menus={menu}
          value={tabValue}
          setTabValue={setTabValue}
          variant="outlined"
        >
          <TabContent id="Mirror" value={tabValue}>
            <Mirror />
          </TabContent>
          <TabContent id="Peek" value={tabValue}>
            <Mirror />
          </TabContent>
        </TabMenu>
      </div>
    </React.Fragment>
  );
};

export default MeetupMirrorPage;
