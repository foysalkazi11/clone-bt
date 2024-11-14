import React, { useEffect } from "react";
import styles from "../../ScheduleMeetup.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import {
  AVMeetupDaysEnum,
  AVMeetupIntervalEnum,
} from "@av-meetup-core/enums/meetup-type";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import { MeetupPanel } from "../../../../page";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { MEETUP_NOW_INVITES } from "data/spaces";
import {
  ScheduleMeetupType,
  ReoccurringIntervalEnum,
} from "../../ScheduleMeetup.component";
import { useFormContext } from "react-hook-form";
import MentionInput from "@atomic/organism/Mention/Mention.component";

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
  createMeetupLoading?: boolean;
  selectedUsers?: any[];
  setSelectedUsers?: React.Dispatch<React.SetStateAction<any[]>>;
};

const Schedule = ({
  changePanel = () => {},
  createMeetupLoading = false,
  selectedUsers = [],
  setSelectedUsers = () => {},
}: ScheduleMeetupProps) => {
  const methods = useFormContext();
  // const scheduleMeetingTypeWatch = methods.watch("scheduleMeetingType");
  const recurringWatch = methods.watch("recurring");
  //const timeWatch = methods.watch("time");
  //console.log({ recurringWatch });

  const handleTimeChange = (timeValue: string) => {
    //const timeValue = event.target.value;
    const [hours, minutes] = timeValue.split(":");
    const hour = parseInt(hours);
    const isAM = hour < 12;

    const formattedTime = `${hour % 12 || 12}:${minutes} ${isAM ? "AM" : "PM"}`;
    methods.setValue("time", formattedTime);
  };
  // useEffect(() => {
  //   if (timeWatch) {
  //     handleTimeChange(timeWatch);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  return (
    <div className={styles.meetups__items}>
      <div className={styles.meetups__formContainer}>
        {/* <fieldset className={styles.meetups__meetingType}>
          <label>Meeting Type </label>
          <RadioButton
            // selected={scheduleMeetingTypeWatch}
            options={[
              {
                id: "Once",
                value: ScheduleMeetupType.Once,
              },
              {
                id: "Reoccurring",
                value: ScheduleMeetupType.Reoccurring,
              },
            ]}
            name="scheduleMeetingType"
          />
        </fieldset> */}
        <Textfield label="Meetup Name" name="meetupName" />
        <Textarea label="Description" name="description" />
        {recurringWatch !== ReoccurringIntervalEnum.None && (
          <MentionInput
            selectedUsers={selectedUsers}
            setSelectedUsers={setSelectedUsers}
          />
        )}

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
            label="Duration(Min)"
            name="duration"
          />
        </div>
        <Dropdown
          className={styles.meetups__dateTimeContainer__item}
          label="Recurring"
          name="recurring"
          options={Object.values(ReoccurringIntervalEnum).map((value) => ({
            id: capitalizeFirstLetter(value),
            value: value,
          }))}
          showPlaceholderLabel={false}
        />

        {recurringWatch === ReoccurringIntervalEnum.Weekly && (
          <Dropdown
            className={styles.meetups__dateTimeContainer__item}
            label="Week Days"
            name="weeklyDays"
            options={Object.values(AVMeetupDaysEnum).map((value) => ({
              id: capitalizeFirstLetter(value),
              value: value,
            }))}
            showPlaceholderLabel={false}
            multiple={true}
          />
        )}
        <div className={styles.meetups__dateTimeContainer}></div>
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
