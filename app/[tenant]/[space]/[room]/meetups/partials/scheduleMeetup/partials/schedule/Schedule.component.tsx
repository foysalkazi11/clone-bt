import React, { useEffect } from "react";
import styles from "./Schedule.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/ui/button/default/Button.component";
import {
  AVMeetupDaysEnum,
  AVMeetupIntervalEnum,
  DurationUnit,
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
  MeetupEndPreferenceEnum,
  MonthlyOccurOnPreferenceEnum,
  MonthlyWeekEnum,
} from "../../ScheduleMeetup.component";
import { useFormContext } from "react-hook-form";
import MentionInput from "@atomic/organism/Mention/Mention.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { BasicSpaceArchive, ShelfVersion } from "@type/graphql";
import AddMeetupShelf from "../meetupShelf/AddMeetupShelf.component";

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
  createMeetupLoading?: boolean;
  selectedUsers?: any[];
  setSelectedUsers?: React.Dispatch<React.SetStateAction<any[]>>;
  meetupShelf?: BasicSpaceArchive[];
  setMeetupShelf?: React.Dispatch<React.SetStateAction<BasicSpaceArchive[]>>;
  editMeetupId?: string;
};

const Schedule = ({
  changePanel = () => {},
  createMeetupLoading = false,
  selectedUsers = [],
  setSelectedUsers = () => {},
  meetupShelf = [],
  setMeetupShelf = () => {},
  editMeetupId = "",
}: ScheduleMeetupProps) => {
  const methods = useFormContext();

  let register: any = {};
  if (methods) {
    register = methods.register;
  }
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

  const reoccurringLabel = React.useMemo(() => {
    let tag = "";
    switch (recurringWatch) {
      case "daily":
        tag = "Day(s)";
        break;
      case "weekly":
        tag = "Week(s)";
        break;
      case "monthly":
        tag = "Month(s)";
        break;
      case "yearly":
        tag = "Year(s)";
        break;

      default:
        break;
    }
    return tag;
  }, [recurringWatch]);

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
        {/* {recurringWatch !== ReoccurringIntervalEnum.None && (
         
        )} */}

        <AddMeetupShelf
          setMeetupShelf={setMeetupShelf}
          meetupShelf={meetupShelf}
          editMeetupId={editMeetupId}
        />

        <div className={styles.meetups__dateTimeContainer}>
          <Textfield
            className={styles.meetups__dateTimeContainer__item}
            type="date"
            label="Date"
            name="date"
          />
          <Textfield
            className={styles.meetups__dateTimeContainer__item}
            type="time"
            label="Time"
            name="time"
            // placeholder="hh:mm AM/PM"
          />
          <div
            className={`${styles.meetups__dateTimeContainer__item} flex items-center justify-between gap-2`}
          >
            <Textfield
              className={"!w-1/2"}
              type="number"
              label="Duration"
              name="duration"
              min={1}
              onKeyDown={(e) => {
                if (e.key === "-" || e.key === "e" || e.key === "E") {
                  e.preventDefault();
                }
              }}
            />
            <Dropdown
              className={"!w-1/2"}
              // label="Recurring"
              name="durationUnit"
              options={Object.values(DurationUnit).map((value) => ({
                id: value === DurationUnit.Minutes ? "Min" : "Hrs",
                value: value,
              }))}
              showPlaceholderLabel={false}
            />
            {/* <span className={styles.meetups__dateTimeContainer__span}>
              Mins
            </span> */}
          </div>
        </div>
        <div className={styles.meetups__reoccurringContainer}>
          <Dropdown
            className={styles.meetups__reoccurringContainer__item}
            label="Recurring"
            name="recurring"
            options={Object.values(ReoccurringIntervalEnum).map((value) => ({
              id: capitalizeFirstLetter(value),
              value: value,
            }))}
            showPlaceholderLabel={false}
          />
          {recurringWatch !== ReoccurringIntervalEnum.None && (
            <div
              className={`${styles.meetups__reoccurringContainer__item} flex items-center justify-center gap-2`}
            >
              {recurringWatch === ReoccurringIntervalEnum.Daily && (
                <Textfield
                  type="number"
                  label="Interval"
                  name="daysInterval"
                  min={1}
                  max={7}
                />
              )}
              {recurringWatch === ReoccurringIntervalEnum.Weekly && (
                <Textfield
                  type="number"
                  label="Interval"
                  name="weeksInterval"
                  min={1}
                  max={7}
                />
              )}
              {recurringWatch === ReoccurringIntervalEnum.Monthly && (
                <Textfield
                  type="number"
                  label="Interval"
                  name="monthsInterval"
                  min={1}
                  max={31}
                />
              )}
              {recurringWatch === ReoccurringIntervalEnum.Yearly && (
                <Textfield
                  type="number"
                  label="Interval"
                  name="yearsInterval"
                  min={1}
                  max={12}
                />
              )}
              {/* <Textfield
                type="number"
                label="Interval"
                name="daysInterval"
                min={1}
              /> */}
              <span className={`${styles.meetups__reoccurringContainer__span}`}>
                {/* {capitalizeFirstLetter(recurringWatch)} */}
                {reoccurringLabel}
              </span>
            </div>
          )}
        </div>
        {recurringWatch === ReoccurringIntervalEnum.Daily && (
          <div className={styles.meetups__monthlyOccursOnContainer}>
            <label htmlFor="ends">Occurs on</label>
            <Checkbox label="WorkDays" name="daysOccursOn" value={"workDays"} />
          </div>
        )}
        {recurringWatch === ReoccurringIntervalEnum.Weekly && <WeekDays />}
        {/* //monthlyOccurOnPreference */}
        {recurringWatch === ReoccurringIntervalEnum.Monthly && (
          <div className={styles.meetups__monthlyOccursOnContainer}>
            <label htmlFor="ends">Occurs on</label>
            <div
              className={
                styles.meetups__monthlyOccursOnContainer__monthlyOccursOnBox
              }
            >
              <div
                className={`${styles.meetups__monthlyOccursOnContainer__leftSide} flex items-center justify-center gap-2`}
              >
                <label
                  htmlFor={MonthlyOccurOnPreferenceEnum.ByDay}
                  className={`${styles.custom_radio}`}
                >
                  <input
                    className={`${styles.custom_radio__radioInput}`}
                    type="radio"
                    id={MonthlyOccurOnPreferenceEnum.ByDay}
                    // name={MonthlyOccurOnPreferenceEnum.ByDay}
                    value={MonthlyOccurOnPreferenceEnum.ByDay}
                    {...register("monthlyOccurOnPreference")}
                  />
                  <div className={styles.custom_radio_content}></div>
                </label>
                <Textfield
                  // className={styles.meetups__dateTimeContainer__item}
                  type="number"
                  label="Day"
                  name="monthlyDate"
                  min={1}
                  max={31}
                />
              </div>
              <div
                className={`${styles.meetups__monthlyOccursOnContainer__rightSide} flex items-center justify-center gap-2`}
              >
                <label
                  htmlFor={MonthlyOccurOnPreferenceEnum.ByWeek}
                  className={`${styles.custom_radio}`}
                >
                  <input
                    className={`${styles.custom_radio__radioInput}`}
                    type="radio"
                    id={MonthlyOccurOnPreferenceEnum.ByWeek}
                    // name={MonthlyOccurOnPreferenceEnum.ByWeek}
                    value={MonthlyOccurOnPreferenceEnum.ByWeek}
                    {...register("monthlyOccurOnPreference")}
                  />
                  <div className={styles.custom_radio_content}></div>
                </label>
                <Dropdown
                  label="Day"
                  name="monthlyWeek"
                  options={Object.values(MonthlyWeekEnum).map((value) => ({
                    id: capitalizeFirstLetter(value),
                    value: value,
                  }))}
                  showPlaceholderLabel={false}
                />
                <Dropdown
                  label="Week Days"
                  name="monthlyDay"
                  options={Object.values(AVMeetupDaysEnum).map((value) => ({
                    id: capitalizeFirstLetter(value),
                    value: value,
                  }))}
                  showPlaceholderLabel={false}
                />
              </div>
            </div>
          </div>
        )}
        {recurringWatch !== ReoccurringIntervalEnum.None && (
          <div className={styles.meetups__endContainer}>
            <label htmlFor="ends">Ends</label>
            <div className={styles.meetups__endContainer__endBox}>
              <div className="flex items-center gap-2">
                <label
                  htmlFor={MeetupEndPreferenceEnum.ByDate}
                  className={`${styles.custom_radio}`}
                >
                  <input
                    className={`${styles.custom_radio__radioInput}`}
                    type="radio"
                    id={MeetupEndPreferenceEnum.ByDate}
                    // name={MeetupEndPreferenceEnum.ByDate}
                    value={MeetupEndPreferenceEnum.ByDate}
                    {...register("meetupEndPreference")}
                  />
                  <div className={styles.custom_radio_content}></div>
                </label>
                <Textfield
                  // className={styles.meetups__dateTimeContainer__item}
                  type="date"
                  label="By"
                  name="endByDate"
                />
              </div>
              <div className="flex items-center gap-2">
                {/* <RadioButton options={[""]} /> */}
                <label
                  htmlFor={MeetupEndPreferenceEnum.ByOccurrence}
                  className={`${styles.custom_radio}`}
                >
                  <input
                    className={`${styles.custom_radio__radioInput}`}
                    type="radio"
                    id={MeetupEndPreferenceEnum.ByOccurrence}
                    // name={MeetupEndPreferenceEnum.ByOccurrence}
                    value={MeetupEndPreferenceEnum.ByOccurrence}
                    {...register("meetupEndPreference")}
                  />
                  <div className={styles.custom_radio_content}></div>
                </label>
                <Textfield
                  // className={styles.meetups__dateTimeContainer__item}
                  type="number"
                  label="Occurrences"
                  name="endByOccurrence"
                />
              </div>
            </div>
          </div>
        )}
        {/* {recurringWatch === ReoccurringIntervalEnum.Weekly && (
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
        )} */}
        <div className={styles.meetups__dateTimeContainer}></div>
        {/* <fieldset className=" flex justify-center">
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
        </fieldset> */}
      </div>
    </div>
  );
};

const WorkDays = () => {};

const WeekDays = () => {
  // const [activeWeekDays, setActiveWeekDays] = React.useState<
  //   AVMeetupDaysEnum[]
  // >([]);
  const methods = useFormContext();
  const weeksOccursOnWatch: AVMeetupDaysEnum[] = methods.watch("weeksOccursOn");

  const toggleWeekDay = (day: AVMeetupDaysEnum) => {
    let copyWeeksOccursOnWatch = [...weeksOccursOnWatch];
    if (copyWeeksOccursOnWatch.includes(day)) {
      copyWeeksOccursOnWatch = copyWeeksOccursOnWatch.filter((d) => d !== day);
    } else {
      copyWeeksOccursOnWatch = [...copyWeeksOccursOnWatch, day];
    }

    methods.setValue("weeksOccursOn", copyWeeksOccursOnWatch);
    // setActiveWeekDays((prev) =>
    //   prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day],
    // );
  };

  return (
    <div className={styles.meetups__weekDaysContainer}>
      <label htmlFor="weekdays">Occurs on </label>
      <div className={styles.meetups__weekDaysContainer__weekDaysBox}>
        {Object.values(AVMeetupDaysEnum).map((day) => (
          <div
            key={day}
            className={`${styles.meetups__weekDaysContainer__weekDaysSingleBox} ${weeksOccursOnWatch?.includes(day) ? styles["meetups__weekDaysContainer--activeBox"] : ""}`}
            onClick={() => toggleWeekDay(day)}
          >
            {capitalizeFirstLetter(day.charAt(0))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schedule;
