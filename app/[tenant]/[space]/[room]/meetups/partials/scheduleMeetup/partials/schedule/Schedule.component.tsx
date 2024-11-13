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
  AVMeetupType,
} from "@av-meetup-core/enums/meetup-type";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import notification from "@atomic/atoms/Notification.component";
import { CreateMeetupInput } from "@av-meetup-core/types";
import {
  MeetForStreamInput,
  MeetUsersTypeEnum,
  MeetupTypeEnum,
  MeetStatusEnum,
} from "@type/graphql";
import { MeetupNowInvitesType } from "data/spaces";
import { useParams } from "next/navigation";
import {
  useToCreateNewMeetup,
  useToCreateNewMeetupForStream,
} from "hooks/api/meetup/useToCreateNewMeetup";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { MeetupPanel } from "../../../../page";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

const meetupDetailsSchema = z.object({
  meetupName: z.string().trim().min(1, { message: "Meetup Name Required" }),
  description: z.string().optional().nullable(),
  date: z.string().trim().min(1, { message: "Date Required" }),
  time: z.string().trim().min(1, { message: "Time Required" }),
  duration: z.string().trim().min(1, { message: "Duration Required" }),
  recurring: z.nativeEnum(AVMeetupIntervalEnum),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  meetupName: "",
  description: "",
  date: "",
  time: "",
  duration: "",
  recurring: AVMeetupIntervalEnum.Daily,
};

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
};

const Schedule = ({ changePanel = () => {} }: ScheduleMeetupProps) => {
  const { space, room } = useParams();
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });
  const [createMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const handleCreateNewMeetup = useToCreateNewMeetup();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();

  const handleCreateMeetup = async (value: TMeetupDetails) => {
    console.log({ shedule: value });

    const isRoom = room !== "room";
    const dataToSend: CreateMeetupInput = {
      spaceId: (space as string) || "",
      roomId: isRoom ? (room as string) : "",
      title: value.meetupName,
      description: value.description || "",
      type: AVMeetupType.Meeting,
      everyone: true,
      participants: [],
      duration: parseInt(value.duration || "0") || 0,
      startTime: new Date(value.date || new Date()),
      recurrence: {
        interval: capitalizeFirstLetter(
          value.recurring,
        ) as AVMeetupIntervalEnum,
        intervalCount: 1,
        endAfterOccurrence: 0,
      },
    };
    try {
      // setCreateMeetupLoading(true);
      // const response = await handleCreateNewMeetup(dataToSend);
      // const input: MeetForStreamInput = {
      //   meetId: response.id || "",
      //   name: response.title,
      //   description: response.description || "",
      //   // tenant: tenant as string,
      //   space: space as string,
      //   room: isRoom ? (room as string) : null,
      //   // createdBy: userId,
      //   meetUsersType: selectedUsers?.length
      //     ? MeetUsersTypeEnum.SelectFromEntity
      //     : MeetUsersTypeEnum.EntityType,
      //   meetupType: MeetupTypeEnum.Meeting,
      //   users: selectedUsers?.map((user) => user?._id),
      //   meetStatus: MeetStatusEnum.Scheduled,
      // };
      // await handleCreateMeetupForStream(input, handleToUpdateCacheMessage);
      // notification("success", "Meetup created successfully");
      // setCreateMeetupLoading(false);
      // changePanel("meetup");
    } catch (error: any) {
      notification(
        "error",
        error?.response?.data?.message || error?.message || "creating meetup",
      );
      setCreateMeetupLoading(false);
    }
  };

  return (
    <div className={styles.meetups__items}>
      <FormProvider {...methods}>
        <form
          className={styles.meetups__formContainer}
          onSubmit={methods.handleSubmit(handleCreateMeetup)}
        >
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
              {createMeetupLoading ? (
                <Spinner variant="white" />
              ) : (
                "Save Meetup"
              )}
            </Button>
          </fieldset>
        </form>
      </FormProvider>
    </div>
  );
};

export default Schedule;
