"use client";
import React, { useEffect, useState } from "react";
import styles from "./ScheduleMeetup.module.scss";
import { MeetupPanel } from "../../page";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Schedule from "./partials/schedule/Schedule.component";
import Invite from "./partials/invitation/Invite.component";
import {
  AVMeetupDaysEnum,
  AVMeetupIntervalEnum,
  AVMeetupModeStatus,
  AVMeetupType,
  DurationUnit,
  MeetingAccessLevel,
  WaitingRoomType,
} from "@av-meetup-core/enums";
import { z } from "zod";
import notification from "library/notification";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import {
  CreateMeetupInput,
  CreateMeetupParticipantInput,
  MeetupRecurrenceDto,
  MeetupUpdateInput,
} from "@av-meetup-core/types";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useReschedulePastMeetup,
  useToCreateNewMeetup,
  useToCreateNewMeetupForStream,
  useToUpdateMeetup,
} from "hooks/api/meetup/useToCreateNewMeetup";
import { useParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import {
  MeetForStreamInput,
  MeetUsersTypeEnum,
  MeetupTypeEnum,
  MeetStatusEnum,
  CreateEditMeetStreamInput,
  DurationUnitEnum,
  CreateNewShelfVersionMutation,
  ShelfVersion,
  BasicSpaceArchive,
} from "@type/graphql";
import { useMeetupContext } from "context/Meetup.context";
import useUpdateMeetStream from "hooks/api/useUpdateMeetStatus";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import Button from "@atomic/ui/button/default/Button.component";
import ScheduleMeetingSettings from "./partials/settings/ScheduleMeetingSettings.component";
import useLocalStorage from "hooks/utils/useLocalStorage";
import useGetScheduleMeetupInfo from "./partials/useGetScheduleMeetupInfo";

export enum MonthlyWeekEnum {
  First = "First",
  Second = "Second",
  Third = "Third",
  Fourth = "Fourth",
  Last = "Last",
}
// ... existing code ...
export const MonthlyWeekMapping = {
  [MonthlyWeekEnum.First]: 1,
  [MonthlyWeekEnum.Second]: 2,
  [MonthlyWeekEnum.Third]: 3,
  [MonthlyWeekEnum.Fourth]: 4,
  [MonthlyWeekEnum.Last]: -1,
};
export const MonthlyWeekMappingReverse = {
  "1": MonthlyWeekEnum.First,
  "2": MonthlyWeekEnum.Second,
  "3": MonthlyWeekEnum.Third,
  "4": MonthlyWeekEnum.Fourth,
  "-1": MonthlyWeekEnum.Last,
};

export enum MonthlyOccurOnPreferenceEnum {
  ByDay = "BY_DAY",
  ByWeek = "BY_WEEK",
}
export enum MeetupEndPreferenceEnum {
  ByDate = "BY_DATA",
  ByOccurrence = "BY_OCCURRENCE",
}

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
    meetupName: z.string().trim().min(1, { message: "Name Required" }),
    description: z.string().optional().nullable(),
    date: z.string().trim().min(1, { message: "Start Date Required" }),
    time: z.string().trim().min(1, { message: "Time Required" }), // Required time field
    duration: z.coerce
      .number()
      .min(1, { message: "Duration Required" })
      .int({ message: "Must be a whole number" }),
    durationUnit: z.nativeEnum(DurationUnit),
    recurring: z.nativeEnum(ReoccurringIntervalEnum),
    //weeklyDays: z.array(z.nativeEnum(AVMeetupDaysEnum)).optional(), // Conditionally required

    daysInterval: z.string().optional(),
    daysOccursOn: z.array(z.string()).optional(),
    weeksInterval: z.string().optional(),
    weeksOccursOn: z.array(z.nativeEnum(AVMeetupDaysEnum)).optional(),
    monthsInterval: z.string().optional(),
    monthlyOccurOnPreference: z
      .nativeEnum(MonthlyOccurOnPreferenceEnum)
      .optional(),
    monthlyOccurOnDayInterval: z.string().optional(),
    monthlyDate: z.string().optional(),
    monthlyWeek: z.nativeEnum(MonthlyWeekEnum).optional(),
    monthlyDay: z.nativeEnum(AVMeetupDaysEnum).optional(),
    yearsInterval: z.string().optional(),
    endByDate: z.string().optional(), // Initially optional
    endByOccurrence: z.string().optional(),
    meetupEndPreference: z.nativeEnum(MeetupEndPreferenceEnum).optional(),
    waitingRoomEnable: z.array(z.string()).optional(),
    waitingRoomParticipantType: z.nativeEnum(WaitingRoomType),
    waitForHost: z.array(z.string()).optional(),
    meetingAccessLabel: z.nativeEnum(MeetingAccessLevel),
  })
  // .refine(
  //   (data) =>
  //     data.recurring !== ReoccurringIntervalEnum.None ||
  //     (data.date && data.date.trim().length > 0),
  //   {
  //     message: "Start Date required",
  //     path: ["date"],
  //   },
  // )
  .refine(
    (data) =>
      data.recurring !== ReoccurringIntervalEnum.None && // Recurring is set to something other than 'None'
      data.meetupEndPreference === MeetupEndPreferenceEnum.ByDate // Meetup should end by date
        ? data.endByDate && data.endByDate.trim().length > 0 // Ensure `endByDate` is non-empty
        : true, // Otherwise, no additional validation
    {
      message: "End Date Required", // Error message if the rule fails
      path: ["endByDate"], // Path where the error will be reported
    },
  )
  .refine(
    (data) =>
      data.recurring !== ReoccurringIntervalEnum.None &&
      data.meetupEndPreference === MeetupEndPreferenceEnum.ByOccurrence
        ? data.endByOccurrence &&
          data.endByOccurrence.trim().length > 0 &&
          parseInt(data.endByOccurrence) >= 1 // Ensure occurrence is at least 1
        : true,
    {
      message: "End Occurrence Required",
      path: ["endByOccurrence"],
    },
  );

type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  // scheduleMeetingType: ScheduleMeetupType.Once,
  meetupName: "",
  description: "",
  date: "",
  time: "",
  duration: 30,
  durationUnit: DurationUnit.Minutes,
  recurring: ReoccurringIntervalEnum.None,
  daysOccursOn: ["workDays"],
  daysInterval: "",
  weeksInterval: "",
  weeksOccursOn: [
    // AVMeetupDaysEnum.Monday,
    // AVMeetupDaysEnum.Tuesday,
    // AVMeetupDaysEnum.Wednesday,
    // AVMeetupDaysEnum.Thursday,
    // AVMeetupDaysEnum.Friday,
  ],
  monthsInterval: "",
  monthlyOccurOnDayInterval: "",
  monthlyOccurOnPreference: MonthlyOccurOnPreferenceEnum.ByDay,
  monthlyDate: "",
  monthlyWeek: MonthlyWeekEnum.First,
  monthlyDay: AVMeetupDaysEnum.Monday,
  meetupEndPreference: MeetupEndPreferenceEnum.ByDate,
  yearsInterval: "",
  waitingRoomEnable: [],
  waitingRoomParticipantType: WaitingRoomType.GuestsOnly,
  waitForHost: [],
  meetingAccessLabel: MeetingAccessLevel.OPEN,
};

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
  editMeetupId?: string;
  updateEditMeetupId?: (meetupId: string) => void;
};

// Add type for menu tabs
type ScheduleMeetupTab = "Details" | "Settings" | "Invites";

const ScheduleMeetup = ({
  changePanel = () => {},
  editMeetupId = "",
  updateEditMeetupId = () => {},
}: ScheduleMeetupProps) => {
  // const [toggler, setToggler] = React.useState(true);
  const [tabValue, setTabValue] = useState<ScheduleMeetupTab>("Details");
  const { space, room } = useParams();
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  const [meetupShelf, setMeetupShelf] = React.useState<
    (BasicSpaceArchive & { [key: string]: any })[]
  >([]); // Explicitly define the type

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });
  const [createMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const handleCreateNewMeetup = useToCreateNewMeetup();
  const handleUpdateMeetup = useToUpdateMeetup();
  const handleReschedulePastMeetup = useReschedulePastMeetup();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const handleUpdateMeetupStream = useUpdateMeetStream();
  const { currentMeetups } = useMeetupContext();
  const { data: scheduleMeetingInviteListData } =
    useGetScheduleMeetupInfo(editMeetupId);
  //const { currentMeetup } = currentMeetups;
  // console.log({ scheduleMeetingInviteListData });

  useEffect(() => {
    if (scheduleMeetingInviteListData?.getAMeetInfo?.shelfVersions) {
      const shelfVersions =
        scheduleMeetingInviteListData?.getAMeetInfo?.shelfVersions;
      setMeetupShelf(
        shelfVersions?.map((shelf) => {
          const { __typename, ...rest } = shelf.archiveInfo; // Exclude __typename
          return {
            //  _id: shelf.archiveInfo?._id,
            //  archiveName: shelf?.archiveInfo?.archiveName,
            // archiveType: shelf?.archiveInfo?.archiveType,
            // source: shelf?.archiveInfo?.source,
            // sourceFrom: shelf?.archiveInfo?.sourceFrom,
            archiveAccess: shelf?.settings?.archiveAccess,
            shelfId: shelf?._id,
            ...rest, // Spread the rest of the properties
          };
        }) || [],
      );
    }
  }, [scheduleMeetingInviteListData?.getAMeetInfo?.shelfVersions]);
  const currentMeetup = React.useMemo(
    () => currentMeetups?.findMeetup(editMeetupId),
    [currentMeetups, editMeetupId],
  );

  const menu = React.useMemo(
    () => [
      { menu: "Details", disable: false },
      { menu: "Settings", disable: false },
      { menu: "Invites", disable: editMeetupId ? false : true },
    ],
    [editMeetupId],
  );
  const handleChangePanel = () => {
    updateEditMeetupId("");
    changePanel("meetup");
  };

  useEffect(() => {
    if (currentMeetup) {
      const {
        recurring,
        title,
        description,
        duration,
        endTime,
        recurrence,
        waitingRoom,
        meetingAccess,
        durationUnit,
      } = currentMeetup;
      // console.log({
      //   meetingAccess: meetingAccess?.level,
      //   meetingAccessLabel: MeetingAccessLevel.Private,
      // });
      // console.log({
      //   meetingAccess: meetingAccess?.level,
      //   meetingAccessLabel: MeetingAccessLevel.OPEN,
      // });

      const { date: startDate, time: startTime } = separateDateAndTime(
        currentMeetup?.startTime || new Date(),
      );
      const reoccurringInterval = recurring
        ? ReoccurringIntervalEnum[
            //@ts-ignore
            recurrence?.interval as ReoccurringIntervalEnum
          ]
        : ReoccurringIntervalEnum.None;
      let resetDate: TMeetupDetails = {
        ...defaultMeetupDetails,
        meetupName: title,
        description,
        date: startDate,
        time: startTime,
        duration: duration || 0,
        durationUnit: durationUnit || DurationUnit.Minutes,
        recurring: reoccurringInterval,
        daysInterval:
          recurrence?.intervalCount === 0 || null
            ? ""
            : `${recurrence?.intervalCount}`,
        waitForHost: waitingRoom?.waitForHost ? ["waitForHost"] : [],
        waitingRoomEnable: waitingRoom?.enabled ? ["waitingRoomEnable"] : [],
      };
      if (waitingRoom?.participantsType) {
        resetDate.waitingRoomParticipantType = waitingRoom?.participantsType;
      }
      if (meetingAccess?.level) {
        resetDate.meetingAccessLabel = meetingAccess?.level;
      }

      if (recurring) {
        const { date: endTime } = separateDateAndTime(
          recurrence?.endDate || new Date(),
        );
        resetDate.meetupEndPreference = MeetupEndPreferenceEnum.ByDate;
        resetDate.endByDate = endTime;
        resetDate.endByOccurrence =
          recurrence?.endAfterOccurrence === 0 || null
            ? ""
            : `${recurrence?.endAfterOccurrence}`;
        const intervalCount =
          recurrence?.intervalCount === 0 || null
            ? ""
            : `${recurrence?.intervalCount}`;

        if (reoccurringInterval === ReoccurringIntervalEnum.Daily) {
          resetDate.daysInterval = intervalCount;
          resetDate.daysOccursOn = recurrence?.weeklyDays?.map((day) =>
            day.toLowerCase(),
          ) as AVMeetupDaysEnum[];
        }
        if (reoccurringInterval === ReoccurringIntervalEnum.Weekly) {
          resetDate.weeksInterval = intervalCount;
          resetDate.weeksOccursOn = recurrence?.weeklyDays?.map((day) =>
            day.toLowerCase(),
          ) as AVMeetupDaysEnum[];
        }
        if (reoccurringInterval === ReoccurringIntervalEnum.Monthly) {
          resetDate.monthsInterval = intervalCount;
          resetDate.monthlyDate =
            recurrence?.monthlyDate === 0 || null
              ? ``
              : `${recurrence?.monthlyDate}`;
          if (recurrence?.monthlyWeek) {
            (resetDate.monthlyOccurOnPreference =
              MonthlyOccurOnPreferenceEnum.ByWeek),
              (resetDate.monthlyWeek =
                MonthlyWeekMappingReverse[
                  recurrence.monthlyWeek.toString() as keyof typeof MonthlyWeekMappingReverse
                ]);
          }
          if (recurrence?.monthlyDay) {
            resetDate.monthlyDay =
              recurrence.monthlyDay.toLowerCase() as AVMeetupDaysEnum;
          }
        }
        if (reoccurringInterval === ReoccurringIntervalEnum.Yearly) {
          resetDate.yearsInterval = intervalCount;
        }
      }

      methods.reset(resetDate);
    }
  }, [currentMeetup, methods]);

  const handleCreateMeetup = async (value: TMeetupDetails) => {
    const isRoom = room !== "room";
    const participants: CreateMeetupParticipantInput[] = selectedUsers?.length
      ? selectedUsers?.map((user) => ({
          email: user?.email || "",
          id: user?._id,
        }))
      : // .concat([{ email, id }])
        [];
    let dataToSend: CreateMeetupInput = {
      //spaceId: (space as string) || "",
      // roomId: isRoom ? (room as string) : "",
      title: value.meetupName,
      description: value.description || "",
      type: AVMeetupType.ScheduledMeeting,
      //everyone: participants?.length ? false : true,
      participants: [],
      duration: value.duration || 0,
      durationUnit: value?.durationUnit,
      //@ts-ignore
      startTime: new Date(
        value.date && value.time ? `${value.date}T${value.time}:00` : new Date(),
      ).toISOString(),
    };
    if (value.recurring !== ReoccurringIntervalEnum.None) {
      let recurrence: MeetupRecurrenceDto = {
        //@ts-ignore
        interval: capitalizeFirstLetter(value.recurring),
        intervalCount: 1,
        endAfterOccurrence: 0,
        weeklyDays: [] as AVMeetupDaysEnum[],
      };
      if (value.recurring === ReoccurringIntervalEnum.Daily) {
        recurrence.intervalCount = parseInt(value.daysInterval as string) || 0;
        recurrence.weeklyDays = value.daysOccursOn?.length
          ? [
              "Monday" as AVMeetupDaysEnum,
              "Tuesday" as AVMeetupDaysEnum,
              "Wednesday" as AVMeetupDaysEnum,
              "Thursday" as AVMeetupDaysEnum,
              "Friday" as AVMeetupDaysEnum,
            ]
          : [
              "Monday" as AVMeetupDaysEnum,
              "Tuesday" as AVMeetupDaysEnum,
              "Wednesday" as AVMeetupDaysEnum,
              "Thursday" as AVMeetupDaysEnum,
              "Friday" as AVMeetupDaysEnum,
              "Saturday" as AVMeetupDaysEnum,
              "Sunday" as AVMeetupDaysEnum,
            ];
      }
      if (value.recurring === ReoccurringIntervalEnum.Weekly) {
        recurrence.intervalCount = parseInt(value.weeksInterval as string) || 0;
        recurrence.weeklyDays = value.weeksOccursOn?.map((day) =>
          capitalizeFirstLetter(day),
        ) as AVMeetupDaysEnum[];
      }
      if (value.recurring === ReoccurringIntervalEnum.Monthly) {
        recurrence.intervalCount =
          parseInt(value.monthsInterval as string) || 0;
        if (
          value.monthlyOccurOnPreference === MonthlyOccurOnPreferenceEnum.ByDay
        ) {
          recurrence.monthlyDate = parseInt(value.monthlyDate || `0`);
        }
        if (
          value.monthlyOccurOnPreference === MonthlyOccurOnPreferenceEnum.ByWeek
        ) {
          recurrence.monthlyWeek = parseInt(
            `${MonthlyWeekMapping[value.monthlyWeek || MonthlyWeekEnum.First]}` ||
              `0`,
          );
          recurrence.monthlyDay =
            (capitalizeFirstLetter(
              value.monthlyDay || "",
            ) as AVMeetupDaysEnum) || AVMeetupDaysEnum.Monday;
        }
      }

      if (value.meetupEndPreference === MeetupEndPreferenceEnum.ByDate) {
        //@ts-ignore
        recurrence.endDate = new Date(`${value.endByDate}`).toISOString();
      }
      if (value.meetupEndPreference === MeetupEndPreferenceEnum.ByOccurrence) {
        recurrence.endAfterOccurrence =
          parseInt(value.endByOccurrence as string) || 0;
      }
      dataToSend.recurrence = recurrence;
    }

    const dataToSendForEdit: MeetupUpdateInput = {
      ...dataToSend,
      // participants: selectedUsers?.map((user) => ({
      //   email: user?.email || "",
      //   // _id: user?._id,
      //   displayName: user?.displayName || [],
      //   image: user?.image || "",
      // })),
      participants: [],
      id: editMeetupId,
      waitingRoom: {
        waitForHost: value?.waitForHost?.length ? true : false,
        enabled: value?.waitingRoomEnable?.length ? true : false,
        participantsType: value?.waitingRoomParticipantType,
      },
      meetingAccess: {
        //@ts-ignore
        level:
          value?.meetingAccessLabel === "Open"
            ? "OPEN"
            : value?.meetingAccessLabel,
      },
    };

    console.log({ value, dataToSend });
    try {
      setCreateMeetupLoading(true);
      const response = editMeetupId
        ? currentMeetup?.status === AVMeetupModeStatus.Closed
          ? await handleReschedulePastMeetup(editMeetupId, dataToSendForEdit)
          : await handleUpdateMeetup(dataToSendForEdit)
        : await handleCreateNewMeetup({
            ...dataToSend,
            roomId: isRoom ? (room as string) : "",
            spaceId: (space as string) || "",
            // everyone: participants?.length ? false : true,
            everyone: false,
            waitingRoom: {
              waitForHost: value?.waitForHost?.length ? true : false,
              enabled: value?.waitingRoomEnable?.length ? true : false,
              participantsType: value?.waitingRoomParticipantType,
            },
            meetingAccess: {
              //@ts-ignore
              level:
                value?.meetingAccessLabel === "Open"
                  ? "OPEN"
                  : value?.meetingAccessLabel,
            },
          });
      const input = {
        //meetId: response.id || "",
        name: response.title,
        description: response.description || "",
        //space: space as string,
        //room: isRoom ? (room as string) : null,
        meetUsersType: participants?.length
          ? MeetUsersTypeEnum.SelectFromEntity
          : MeetUsersTypeEnum.EntityType,
        meetupType: MeetupTypeEnum.Meeting,
        // scheduleMeetMembers: participants?.map((user) => ({
        //   userId: user?.id,
        //   email: user?.email,
        //   message: "",
        // })),
        meetStatus: MeetStatusEnum.Scheduled,
        isScheduleMeetup: true,
        scheduleMessageSetting: {
          date: new Date(
            value.date && value.time ? `${value.date}T${value.time}:00` : new Date(),
          ).toISOString(),
          duration: `${value.duration || 0}`,
          recurring: capitalizeFirstLetter(value.recurring),
          weekdays: dataToSend.recurrence?.weeklyDays,
          time: value?.time || "",
          durationUnit: DurationUnitEnum[value.durationUnit],
          endDate: value?.endByDate || "",
        },
      };
      const inputForCreateNewStream: MeetForStreamInput = {
        ...input,
        space: space as string,
        room: isRoom ? (room as string) : null,
        meetId: response.id || "",
        shortId: response.shortId || "",
        passcode: response.meetingAccess?.passcode || "",
        // shelfIds: [],
      };
      const inputEditStream: CreateEditMeetStreamInput = {
        ...input,
        sendEmail: true,
        hasRescheduled: currentMeetup?.status === AVMeetupModeStatus.Closed,
        // shelfIds: [],
        //users: selectedUsers?.map((user) => user?._id),
        // meetStatus: MeetStatusEnum.Created,
      };
      editMeetupId
        ? await handleUpdateMeetupStream(
            {
              createEditMeetStream: inputEditStream,
              editId: editMeetupId,
            },
            handleToUpdateCacheMessage,
          )
        : await handleCreateMeetupForStream(
            inputForCreateNewStream,
            handleToUpdateCacheMessage,
          );
      notification(
        "success",
        `Meetup ${editMeetupId ? "updated" : "created"} successfully`,
      );
      setCreateMeetupLoading(false);
      //handleChangePanel();
      updateEditMeetupId(response.id || "");
    } catch (error: any) {
      console.error("[ScheduleMeetup] create failed:", error);
      const graphqlMsg = error?.graphQLErrors?.[0]?.message;
      const msg = graphqlMsg || error?.message || "Failed to create meetup";
      notification("error", msg);
      setCreateMeetupLoading(false);
    }
  };

  const handleInviteUser = (value: any) => {
    console.log(value);
  };

  useEffect(() => {
    if (editMeetupId) {
      currentMeetups.getMeetupById(editMeetupId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editMeetupId]);

  return (
    <div className={styles.meetups}>
      <Actionbar
        title={"Schedule Meetup"}
        // title={
        //   currentMeetup?.status === AVMeetupModeStatus.Closed
        //     ? "Reschedule Meetup"
        //     : editMeetupId
        //       ? "Update Meetup"
        //       : "Schedule Meetup"
        // }
        onCustomBack={handleChangePanel}
      >
        {tabValue !== "Invites" && (
          <Button
            type="button"
            align="center"
            variant="contained"
            color="secondary"
            butSize="sm"
            disabled={createMeetupLoading}
            onClick={methods.handleSubmit(handleCreateMeetup)}
          >
            {createMeetupLoading ? (
              <Spinner variant="white" />
            ) : currentMeetup?.status === AVMeetupModeStatus.Closed ? (
              "Reschedule"
            ) : editMeetupId ? (
              "Update"
            ) : (
              "Save"
            )}
          </Button>
        )}

        {/* <div className={styles.meetupActionButtons}>
          <IconButton variant="outline" icon={faCalendarDays} />
        </div> */}
      </Actionbar>
      {/* <MeetupHeader
        title={
          currentMeetup?.status === AVMeetupModeStatus.Closed
            ? "Reschedule Meetup"
            : "Schedule Meetup"
        }
        onBack={handleChangePanel}
      /> */}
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
              {/* <form onSubmit={methods.handleSubmit(handleCreateMeetup)}> */}
              <Schedule
                changePanel={handleChangePanel}
                // selectedUsers={selectedUsers}
                // setSelectedUsers={setSelectedUsers}
                createMeetupLoading={createMeetupLoading}
                meetupShelf={meetupShelf}
                setMeetupShelf={setMeetupShelf}
                editMeetupId={editMeetupId}
              />
              {/* </form> */}
            </FormProvider>
          </TabContent>
          <TabContent id="Settings" value={tabValue}>
            <FormProvider {...methods}>
              {/* <form onSubmit={methods.handleSubmit(handleCreateMeetup)}> */}
              <ScheduleMeetingSettings />
              {/* </form> */}
            </FormProvider>
          </TabContent>
          <TabContent id="Invites" value={tabValue}>
            <Invite
              handleInviteSubmit={handleInviteUser}
              selectedUsers={selectedUsers}
              setSelectedUsers={setSelectedUsers}
              editMeetupId={editMeetupId}
              message={methods.watch("description") || ""}
              scheduleMeetingInviteListData={scheduleMeetingInviteListData}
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

function separateDateAndTime(startTime: Date) {
  const dateObject = new Date(startTime);

  // Extract date in YYYY-MM-DD format
  const date = dateObject.toISOString().split("T")[0];

  // Extract time in HH:mm format
  const time = dateObject.toTimeString().split(" ")[0].slice(0, 5);

  return { date, time };
}
