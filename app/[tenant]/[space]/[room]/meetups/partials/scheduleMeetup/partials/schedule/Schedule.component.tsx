import React from "react";
import styles from "../../ScheduleMeetup.module.scss";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import {
  AVMeetupDaysEnum,
  AVMeetupIntervalEnum,
} from "@av-meetup-core/enums/meetup-type";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";

const meetupDetailsSchema = z.object({
  meetupName: z.string(),
  description: z.string().nullable(),
  date: z.string().nullable(),
  time: z.string().nullable(),
  duration: z.number().nullable(),
  recurring: z.nativeEnum(AVMeetupIntervalEnum),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  meetupName: "",
  description: "",
  date: "",
  time: "",
  duration: 0,
  recurring: AVMeetupIntervalEnum.Weekly,
};

const Schedule = () => {
  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });
  return (
    <div className={styles.meetups__items}>
      <FormProvider {...methods}>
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
            >
              {"Save Meetup"}
            </Button>
          </fieldset>
        </div>
      </FormProvider>
    </div>
  );
};

export default Schedule;
