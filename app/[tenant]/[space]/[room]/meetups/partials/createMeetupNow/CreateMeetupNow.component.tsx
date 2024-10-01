"use client";
import React from "react";
import styles from "./CreateMeetupNow.module.scss";
import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import { MeetupPanel } from "../../page";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import Button from "@atomic/atoms/Button/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import { useMeetup } from "@bigtopa/meetup-react";
import { MeetupInput } from "@bigtopa/meetup-react/lib/types";
import notification from "@atomic/atoms/Notification.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { MEETUP_NOW_INVITES, MeetupNowInvitesType } from "data/spaces";

const menu = ["Details", "Invites"] as const;

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
};
const meetupDetailsSchema = z.object({
  meetupName: z.string().trim().min(1, { message: "Meetup name required" }),
  description: z.string().nullable(),
  invites: z.nativeEnum(MeetupNowInvitesType),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  meetupName: "",
  description: "",
  invites: MeetupNowInvitesType.Everyone,
};

const CreateMeetupNow = ({ changePanel = () => {} }: ScheduleMeetupProps) => {
  const { space } = useParams();
  const { actions } = useMeetup();
  const [crateMeetupLoading, setCreateMeetupLoading] = React.useState(false);

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  const handleCreateMeetup = async (value: TMeetupDetails) => {
    console.log(value);

    const dataToSend: MeetupInput = {
      spaceId: (space as string) || "",
      title: value.meetupName,
      description: value.description || "",
      type: "Webinar",
      subType: undefined,
      state: "Instant",
    };

    try {
      setCreateMeetupLoading(true);
      const response = await actions.createMeetup(dataToSend);
      notification("success", "Meetup created successfully");
      setCreateMeetupLoading(false);
      changePanel("meetup");
    } catch (error: any) {
      notification(
        "error",
        error?.response?.data?.message || "creating meetup",
      );
      setCreateMeetupLoading(false);
    }
  };

  return (
    <div className={styles.meetups}>
      <MeetupHeader title="Meet Now" onBack={() => changePanel("meetup")} />
      <div className={styles.meetups__content}>
        <FormProvider {...methods}>
          <form
            className={styles.meetups__formContainer}
            onSubmit={methods.handleSubmit(handleCreateMeetup)}
          >
            <fieldset className={styles.meetups__invites}>
              <label>Invites </label>
              <RadioButton
                selected={methods.watch("invites")}
                options={MEETUP_NOW_INVITES}
                name="invites"
              />
            </fieldset>

            <Textfield label="Meetup Name" name="meetupName" />
            <Textarea label="Description" name="description" />

            <fieldset className=" flex jc-center">
              <Button
                type="submit"
                align="center"
                variant="contained"
                color="primary"
                width={220}
                disabled={crateMeetupLoading}
              >
                {crateMeetupLoading ? (
                  <Spinner variant="white" />
                ) : (
                  "Save Meetup"
                )}
              </Button>
            </fieldset>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default CreateMeetupNow;
