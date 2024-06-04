"use client";
import React from "react";
import styles from "./MeetupMirror.module.scss";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faMicrophone, faVideo } from "@fortawesome/pro-light-svg-icons";
import Mirror from "./mirror/Mirror.component";
import { faArrowLeft } from "@fortawesome/pro-regular-svg-icons";
import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import { MeetupPanel } from "../../../(thread)/(stream)/meetups/page";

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

type MeetupMirrorProps = {
  changePanel?: (panel: MeetupPanel) => void;
};

const MeetupMirror = ({ changePanel = () => {} }: MeetupMirrorProps) => {
  const [toggler, setToggler] = React.useState(true);
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Mirror");

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  return (
    <React.Fragment>
      <MeetupHeader
        title="Meetup Mirror"
        onBack={() => changePanel("meetup")}
      />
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

export default MeetupMirror;
