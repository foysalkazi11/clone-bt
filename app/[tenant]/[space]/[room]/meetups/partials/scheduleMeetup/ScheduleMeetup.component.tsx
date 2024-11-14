"use client";
import React from "react";
import styles from "./ScheduleMeetup.module.scss";
import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import { MeetupPanel } from "../../page";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import Schedule from "./partials/schedule/Schedule.component";
import Invite from "@atomic/organism/invite/Invite.component";
import { SPACE_USER_TYPE } from "data/users";
import { AVMeetupIntervalEnum, AVMeetupType } from "@av-meetup-core/enums";
import { z } from "zod";
import notification from "@atomic/atoms/Notification.component";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { CreateMeetupInput } from "@av-meetup-core/types";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useToCreateNewMeetup,
  useToCreateNewMeetupForStream,
} from "hooks/api/meetup/useToCreateNewMeetup";
import { useParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";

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

const menu = ["Details", "Invites"] as const;
type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
};

const ScheduleMeetup = ({ changePanel = () => {} }: ScheduleMeetupProps) => {
  const [toggler, setToggler] = React.useState(true);
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Details");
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
                <Schedule changePanel={changePanel} />
              </form>
            </FormProvider>
          </TabContent>
          <TabContent id="Invites" value={tabValue}>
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
