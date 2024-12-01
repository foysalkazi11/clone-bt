"use client";
import React from "react";
import styles from "./ScheduleMeetup.module.scss";
import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import { MeetupPanel } from "../../page";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import Schedule from "./partials/schedule/Schedule.component";
import Invite from "@atomic/organism/invite/Invite.component";
import { SPACE_USER_TYPE } from "data/users";
import {
  AVMeetupDaysEnum,
  AVMeetupIntervalEnum,
  AVMeetupType,
} from "@av-meetup-core/enums";
import { z } from "zod";
import notification from "@atomic/atoms/Notification.component";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import {
  CreateMeetupInput,
  CreateMeetupParticipantInput,
} from "@av-meetup-core/types";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useToCreateNewMeetup,
  useToCreateNewMeetupForStream,
} from "hooks/api/meetup/useToCreateNewMeetup";
import { useParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import {
  MeetForStreamInput,
  MeetUsersTypeEnum,
  MeetupTypeEnum,
  MeetStatusEnum,
} from "@type/graphql";
import { useUser } from "context/Auth.context";

export enum ScheduleMeetupType {
  Once = "ONCE",
  Reoccurring = "REOCCURRING",
}

export enum WeeklyDaysType {
  Sunday = "sunday",
  Monday = "monday",
  Tuesday = "tuesday",
  Wednesday = "wednesday",
  Thursday = "thursday",
  Friday = "friday",
  Saturday = "saturday",
  All = "all",
}
export enum ReoccurringIntervalEnum {
  None = "none",
  Daily = "daily",
  Weekly = "weekly",
  Monthly = "monthly",
  Yearly = "yearly",
}

const meetupDetailsSchema = z
  .object({
    meetupName: z.string().trim().min(1, { message: "Meetup Name Required" }),
    description: z.string().optional().nullable(),
    date: z.string().optional(), // Initially optional
    time: z.string().trim().min(1, { message: "Time Required" }), // Required time field
    duration: z.string().trim().min(1, { message: "Duration Required" }),
    recurring: z.nativeEnum(ReoccurringIntervalEnum),
    weeklyDays: z.array(z.nativeEnum(AVMeetupDaysEnum)).optional(), // Conditionally required
  })
  .refine(
    (data) =>
      data.recurring !== ReoccurringIntervalEnum.None ||
      (data.date && data.date.trim().length > 0),
    {
      message: "Date is required",
      path: ["date"],
    },
  );
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  // scheduleMeetingType: ScheduleMeetupType.Once,
  meetupName: "",
  description: "",
  date: "",
  time: "",
  duration: "",
  recurring: ReoccurringIntervalEnum.None,
  weeklyDays: [
    AVMeetupDaysEnum.Monday,
    AVMeetupDaysEnum.Tuesday,
    AVMeetupDaysEnum.Wednesday,
    AVMeetupDaysEnum.Thursday,
    AVMeetupDaysEnum.Friday,
    AVMeetupDaysEnum.Saturday,
    AVMeetupDaysEnum.Sunday,
  ], // Default to an array of selected days
};

const menu = ["Details", "Sent"] as const;
type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
};

const ScheduleMeetup = ({ changePanel = () => {} }: ScheduleMeetupProps) => {
  const [toggler, setToggler] = React.useState(true);
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Details");
  const { space, room } = useParams();
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  const { email, id } = useUser();
  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });
  const [createMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const handleCreateNewMeetup = useToCreateNewMeetup();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();

  const handleCreateMeetup = async (value: TMeetupDetails) => {
    const isRoom = room !== "room";
    const participants: CreateMeetupParticipantInput[] = selectedUsers?.length
      ? selectedUsers
          ?.map((user) => ({
            email: user?.email || "",
            id: user?._id,
          }))
          .concat([{ email, id }])
      : [];
    const dataToSend: CreateMeetupInput = {
      spaceId: (space as string) || "",
      roomId: isRoom ? (room as string) : "",
      title: value.meetupName,
      description: value.description || "",
      type: AVMeetupType.ScheduledMeeting,
      everyone: participants?.length ? false : true,
      participants,
      duration: parseInt(value.duration || "0") || 0,
      startTime: new Date(value.date || new Date()),
    };
    if (value.recurring !== ReoccurringIntervalEnum.None) {
      dataToSend.recurrence = {
        //@ts-ignore
        interval: capitalizeFirstLetter(value.recurring),
        intervalCount: 1,
        endAfterOccurrence: 0,
        weeklyDays: value.weeklyDays?.map((day) =>
          capitalizeFirstLetter(day),
        ) as AVMeetupDaysEnum[],
      };
    }
    console.log({ value, dataToSend });
    try {
      setCreateMeetupLoading(true);
      const response = await handleCreateNewMeetup(dataToSend);
      const input: MeetForStreamInput = {
        meetId: response.id || "",
        name: response.title,
        description: response.description || "",
        // tenant: tenant as string,
        space: space as string,
        room: isRoom ? (room as string) : null,
        // createdBy: userId,
        meetUsersType: participants?.length
          ? MeetUsersTypeEnum.SelectFromEntity
          : MeetUsersTypeEnum.EntityType,
        meetupType: MeetupTypeEnum.Meeting,
        users: participants?.map((user) => user?.id),
        meetStatus: MeetStatusEnum.Scheduled,
        isScheduleMeetup: true,
        scheduleMessageSetting:
          value.recurring === ReoccurringIntervalEnum.None
            ? {}
            : {
                date: value.date,
                duration: value.duration,
                recurring: capitalizeFirstLetter(value.recurring),
                weekdays: value.weeklyDays?.map((day) =>
                  capitalizeFirstLetter(day),
                ),
              },
      };
      await handleCreateMeetupForStream(input, handleToUpdateCacheMessage);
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

  const handleInviteUser = (value: any) => {
    console.log(value);
  };

  return (
    <div className={styles.meetups}>
      <MeetupHeader
        title="Schedule Meetup"
        onBack={() => changePanel("meetup")}
      />
      <div className={styles.meetups__content}>
        <TabMenu
          menus={menu}
          value={tabValue}
          setTabValue={setTabValue}
          variant="outlined"
          size="large"
          fluid={true}
        >
          <TabContent id="Details" value={tabValue}>
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(handleCreateMeetup)}>
                <Schedule
                  changePanel={changePanel}
                  selectedUsers={selectedUsers}
                  setSelectedUsers={setSelectedUsers}
                  createMeetupLoading={createMeetupLoading}
                />
              </form>
            </FormProvider>
          </TabContent>
          <TabContent id="Sent" value={tabValue}>
            <Invite
              handleInviteSubmit={handleInviteUser}
              // role={SPACE_USER_TYPE}
            />
          </TabContent>
        </TabMenu>
        {/*         
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Details"
          rightToggleHeading="Invites"
          headingStyle={{
            padding: "15px 5px",
          }}
        /> */}
      </div>
    </div>
  );
};

export default ScheduleMeetup;
