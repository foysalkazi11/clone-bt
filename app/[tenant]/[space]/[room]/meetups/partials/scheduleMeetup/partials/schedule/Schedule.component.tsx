import React from "react";
import styles from "../../ScheduleMeetup.module.scss";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";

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
              // className={styles.meetups__dateTimeContainer__item}
              style={{
                // maxWidth: "15rem"
                flex: 2,
              }}
              type="date"
              label="Date"
              name="date"
            />
            <Textfield
              // className={styles.meetups__dateTimeContainer__item}
              style={{
                // maxWidth: "14rem",
                flex: 2,
              }}
              type="time"
              label="Time"
              name="time"
            />
            <Textfield
              // className={styles.meetups__dateTimeContainer__item}
              style={{
                // maxWidth: "10rem"
                flex: 1,
              }}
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
