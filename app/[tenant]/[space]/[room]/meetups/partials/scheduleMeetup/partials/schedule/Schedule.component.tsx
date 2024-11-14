import React from "react";
import styles from "../../ScheduleMeetup.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import { AVMeetupIntervalEnum } from "@av-meetup-core/enums/meetup-type";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import { MeetupPanel } from "../../../../page";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
  createMeetupLoading?: boolean;
};

const Schedule = ({
  changePanel = () => {},
  createMeetupLoading = false,
}: ScheduleMeetupProps) => {
  return (
    <div className={styles.meetups__items}>
      <div className={styles.meetups__formContainer}>
        <Textfield label="Meetup Name" name="meetupName" />
        <Textarea label="Description" name="description" />
        <div className={styles.meetups__dateTimeContainer}>
          <Textfield
            className={styles.meetups__dateTimeContainer__item}
            // style={{
            //   // maxWidth: "15rem"
            //   flex: 2,
            // }}
            type="date"
            label="Date"
            name="date"
          />
          <Textfield
            className={styles.meetups__dateTimeContainer__item}
            // style={{
            //   // maxWidth: "14rem",
            //   flex: 2,
            // }}
            type="time"
            label="Time"
            name="time"
            // placeholder="hh:mm AM/PM"
          />
          <Textfield
            className={styles.meetups__dateTimeContainer__item}
            // style={{
            //   // maxWidth: "10rem"
            //   flex: 1,
            // }}
            type="number"
            label="Duration"
            name="duration"
          />
          <Dropdown
            label="Recurring"
            name="recurring"
            options={Object.values(AVMeetupIntervalEnum).map((value) => ({
              id: capitalizeFirstLetter(value),
              value: value,
            }))}
            showPlaceholderLabel={false}
          />
        </div>
        <div className={styles.meetups__dateTimeContainer}>
          {/* <Dropdown
              label="Recurring"
              name="recurring"
              options={Object.values(AVMeetupIntervalEnum).map((value) => ({
                id: capitalizeFirstLetter(value),
                value: value,
              }))}
              showPlaceholderLabel={false}
            /> */}
          {/* <Dropdown
              label="Repeat"
              // name="repeat"
              options={Object.values(AVMeetupDaysEnum).map((value) => ({
                id: capitalizeFirstLetter(value),
                value: value,
              }))}
              showPlaceholderLabel={false}
              multiple={true}
            /> */}
        </div>
        <fieldset className=" flex jc-center">
          <Button
            type="submit"
            align="center"
            variant="contained"
            color="primary"
            width={220}
            disabled={createMeetupLoading}
          >
            {createMeetupLoading ? <Spinner variant="white" /> : "Save Meetup"}
          </Button>
        </fieldset>
      </div>
    </div>
  );
};

export default Schedule;
