"use client";
import React from "react";
import styles from "./ScheduleMeetup.module.scss";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import { MeetupPanel } from "../../../(thread)/(stream)/meetups/page";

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

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
};

const ScheduleMeetup = ({ changePanel = () => {} }: ScheduleMeetupProps) => {
  const [toggler, setToggler] = React.useState(true);

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  return (
    <div className={styles.meetups}>
      <MeetupHeader
        title="Schedule Meetup"
        onBack={() => changePanel("meetup")}
      />
      <div className={styles.meetups__content}>
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Details"
          rightToggleHeading="Invites"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
      </div>
      <div className={styles.meetups__items}>
        <FormProvider {...methods}>
          <div className={styles.meetups__formContainer}>
            <Textfield label="Meetup Name" name="meetupName" />
            <Textarea label="Description" name="description" />
            <div className={styles.meetups__dateTimeContainer}>
              <Textfield
                // className={styles.meetups__dateTimeContainer__item}
                style={{ maxWidth: "15rem", width: "100%" }}
                type="date"
                label="Date"
                name="date"
              />
              <Textfield
                // className={styles.meetups__dateTimeContainer__item}
                style={{ maxWidth: "14rem", width: "100%" }}
                type="time"
                label="Time"
                name="time"
              />
              <Textfield
                // className={styles.meetups__dateTimeContainer__item}
                style={{ maxWidth: "10rem", width: "100%" }}
                type="number"
                label="Duration"
                name="duration"
              />
            </div>
            <fieldset className=" flex jc-center">
              <Button
                type="submit"
                align="center"
                variant="contained"
                color="secondary"
                width={220}
              >
                {"Save Meetup"}
              </Button>
            </fieldset>
          </div>
        </FormProvider>
      </div>
    </div>
  );
};

export default ScheduleMeetup;
