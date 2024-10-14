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
import { useMutation } from "@apollo/client";
import { CREATE_NEW_MEET_FOR_STREAM } from "@graphql/meetup.graphql";
import {
  MeetForStreamInput,
  MeetStatusEnum,
  MeetUsersTypeEnum,
  MeetupTypeEnum,
} from "@type/graphql";
//import { handleToUpdateCacheMessage } from "@graphql/cache/_thread";
import { useUser } from "context/Auth.context";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";

type TMeetupInfo = {
  name: string;
  description: string;
  meetId: string;
};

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
  const { space, room, tenant } = useParams();
  const { id: userId } = useUser();
  const { actions, service } = useMeetup();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const [crateMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const [createNewMeetupForStream] = useMutation(CREATE_NEW_MEET_FOR_STREAM, {
    update(cache, { data }) {
      if (!data || !data?.createNewMeetForStream) return;
      //addMessageToThread(cache, data?.createMessage);
      handleToUpdateCacheMessage(cache, data?.createNewMeetForStream);
    },
  });

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  const handleCreateMeetupForStream = async (meetupInfo: TMeetupInfo) => {
    const isRoom = room !== "room";
    const input: MeetForStreamInput = {
      ...meetupInfo,
      // tenant: tenant as string,
      space: space as string,
      room: isRoom ? (room as string) : null,
      // createdBy: userId,
      meetUsersType: MeetUsersTypeEnum.EntityType,
      meetupType: MeetupTypeEnum.MeetNow,
      users: [],
      meetStatus: MeetStatusEnum.Created,
    };
    try {
      const res = await createNewMeetupForStream({ variables: { input } });
    } catch (error: any) {
      throw new Error(
        error.message || `Not able to createMeetup for ${meetupInfo.name}`,
      );
    }
  };

  const handleCreateMeetup = async (value: TMeetupDetails) => {
    const dataToSend: MeetupInput = {
      spaceId: (space as string) || "",
      title: value.meetupName,
      description: value.description || "",
      type: "Meeting",
      // subType: undefined,
      state: "Instant",
      tenantId: tenant as string,
      userId,
    };

    try {
      setCreateMeetupLoading(true);
      const response = await service.createMeetup(dataToSend);
      await handleCreateMeetupForStream({
        //@ts-expect-error
        meetId: response.data._id || response.data.id || "",
        name: response.data.title,
        description: response.data.description || "",
      });
      notification("success", "Meetup created successfully");
      setCreateMeetupLoading(false);
      changePanel("meetup");
    } catch (error: any) {
      notification(
        "error",
        error?.response?.data?.message || error?.message || "creating meetup",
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
