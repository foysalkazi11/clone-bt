"use client";
import React, { useState } from "react";
import styles from "./CreateMeetupNow.module.scss";
import { MeetupPanel } from "../../page";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import Button from "@atomic/ui/button/default/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import {
  AVMeetup,
  CreateMeetupInput,
  MeetupUpdateInput,
} from "@av-meetup-core/types";
import notification from "library/notification";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { MEETUP_NOW_INVITES, MeetupNowInvitesType } from "data/spaces";

import {
  CreateEditMeetStreamInput,
  MeetForStreamInput,
  MeetStatusEnum,
  MeetupTypeEnum,
  MeetUsersTypeEnum,
  // UserProfile,
} from "@type/graphql";
//import { handleToUpdateCacheMessage } from "@graphql/cache/_thread";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { AVMeetupType } from "@av-meetup-core/enums";
import {
  useToCreateNewMeetup,
  useToCreateNewMeetupForStream,
  useToUpdateMeetup,
} from "hooks/api/meetup/useToCreateNewMeetup";
import { useMeetupContext } from "context/Meetup.context";
import useUpdateMeetStream from "hooks/api/useUpdateMeetStatus";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import useToGetMentionList from "hooks/api/useToGetMentionList";
import useDebounce from "hooks/useDebounce";

type TMeetupInfo = {
  name: string;
  description: string;
  meetId: string;
};

type ScheduleMeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
  editMeetupId?: string;
  updateEditMeetupId?: (meetupId: string) => void;
};
const meetupDetailsSchema = z.object({
  meetupName: z.string().trim().min(1, { message: "Meetup name required" }),
  description: z.string().nullable(),
  invites: z.nativeEnum(MeetupNowInvitesType),
  // participants: z.array(UserProfile),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  meetupName: "",
  description: "",
  invites: MeetupNowInvitesType.Everyone,
  // participants: [],
};

const CreateMeetupNow = ({
  changePanel = () => {},
  editMeetupId = "",
  updateEditMeetupId = () => {},
}: ScheduleMeetupProps) => {
  const { space, room } = useParams();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const [crateMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]); // Selected users
  const handleCreateNewMeetup = useToCreateNewMeetup();
  const handleUpdateMeetup = useToUpdateMeetup();
  const handleUpdateMeetupStream = useUpdateMeetStream();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const { currentMeetups } = useMeetupContext();
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  const debounceValue = useDebounce(inputValue, 300);
  const { data } = useToGetMentionList(debounceValue, true, "home");
  // const { currentMeetup } = currentMeetups;
  const currentMeetup = React.useMemo(
    () => currentMeetups?.findMeetup(editMeetupId),
    [currentMeetups, editMeetupId],
  );
  console.log({ currentMeetup });

  const handleChangePanel = () => {
    updateEditMeetupId("");
    changePanel("meetup");
  };

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  //Update default values based on currentMeetup
  React.useEffect(() => {
    if (currentMeetup) {
      methods.reset({
        meetupName: currentMeetup.title,
        description: currentMeetup.description,
        invites: MeetupNowInvitesType.Everyone,
        // participants: currentMeetup.participants || [], // Uncomment if needed
      });
    }
  }, [currentMeetup, methods]);

  const inviteWatch = methods.watch("invites");

  const handleCreateMeetup = async (value: TMeetupDetails) => {
    const isRoom = room !== "room";
    const dataToSend: CreateMeetupInput = {
      spaceId: (space as string) || "",
      roomId: isRoom ? (room as string) : "",
      title: value.meetupName,
      description: value.description || "",
      type: AVMeetupType.Meeting,
      everyone: value.invites === MeetupNowInvitesType.Everyone,
      participants: selectedUsers?.map((user) => ({
        email: user?.email || "",
        id: user?._id,
      })),
    };

    const dataToSendForEdit: MeetupUpdateInput = {
      spaceId: (space as string) || "",
      // roomId: isRoom ? (room as string) : "",
      title: value.meetupName,
      description: value.description || "",
      type: AVMeetupType.Meeting,
      // everyone: value.invites === MeetupNowInvitesType.Everyone,
      participants: selectedUsers?.map((user) => ({
        // email: user?.email || "",
        _id: user?._id,
        displayName: user?.displayName || [],
        image: user?.image || "",
      })),
      id: editMeetupId,
    };

    try {
      setCreateMeetupLoading(true);
      const response: AVMeetup = editMeetupId
        ? await handleUpdateMeetup(dataToSendForEdit)
        : await handleCreateNewMeetup(dataToSend);
      const input: MeetForStreamInput = {
        meetId: response.id || "",
        name: response.title,
        description: response.description || "",
        // tenant: tenant as string,
        space: space as string,
        room: isRoom ? (room as string) : null,
        // createdBy: userId,
        meetUsersType: selectedUsers?.length
          ? MeetUsersTypeEnum.SelectFromEntity
          : MeetUsersTypeEnum.EntityType,
        meetupType: MeetupTypeEnum.MeetNow,
        users: selectedUsers?.map((user) => user?._id),
        meetStatus: MeetStatusEnum.Created,
        passcode: response.meetingAccess?.passcode || "",
        shortId: response.shortId || "",
        // shelfIds: [],
      };
      const inputEditStream: CreateEditMeetStreamInput = {
        // meetId: response.id || "",
        name: response.title,
        description: response.description || "",
        // tenant: tenant as string,
        // space: space as string,
        // room: isRoom ? (room as string) : null,
        // createdBy: userId,
        meetUsersType: selectedUsers?.length
          ? MeetUsersTypeEnum.SelectFromEntity
          : MeetUsersTypeEnum.EntityType,
        meetupType: MeetupTypeEnum.MeetNow,
        users: selectedUsers?.map((user) => user?._id),
        // shelfIds: [],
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
        : await handleCreateMeetupForStream(input, handleToUpdateCacheMessage);
      notification(
        "success",
        `Meetup ${editMeetupId ? "updated" : "created"} successfully`,
      );
      setCreateMeetupLoading(false);
      handleChangePanel();
    } catch (error: any) {
      notification(
        "error",
        error?.response?.data?.message ||
          error?.message ||
          `Failed to ${editMeetupId ? "update" : "create"} meetup`,
      );
      setCreateMeetupLoading(false);
    }
  };

  return (
    <div className={styles.meetups}>
      <Actionbar title="Meet Now" onCustomBack={handleChangePanel}>
        <Button
          type="button"
          align="center"
          variant="contained"
          color="secondary"
          butSize="sm"
          disabled={crateMeetupLoading}
          onClick={methods.handleSubmit(handleCreateMeetup)}
        >
          {crateMeetupLoading ? <Spinner variant="white" /> : "Save"}
        </Button>
        {/* <div className={styles.meetupActionButtons}>
          <IconButton variant="outline" icon={faCalendarDays} />
        </div> */}
      </Actionbar>

      {/* <MeetupHeader title="Meet Now" onBack={handleChangePanel} /> */}
      <div className={styles.meetups__content}>
        <FormProvider {...methods}>
          <div
            className={styles.meetups__formContainer}
            // onSubmit={methods.handleSubmit(handleCreateMeetup)}
          >
            <fieldset className={styles.meetups__invites}>
              <label>Invites </label>
              <RadioButton
                selected={inviteWatch}
                options={MEETUP_NOW_INVITES}
                name="invites"
              />
            </fieldset>
            {inviteWatch === MeetupNowInvitesType.Users && (
              <>
                <SearchParticipantWithCheckbox
                  selectedUsers={selectedUsers}
                  setSelectedUsers={setSelectedUsers}
                  // showIncludeMe
                  // spaceId="home"
                  tagAndInputInSameRow
                  users={data?.getUserMentionList}
                  inputValue={inputValue}
                  setInputValue={setInputValue}
                />
                {/* <MentionInput
                  selectedUsers={selectedUsers}
                  setSelectedUsers={setSelectedUsers}
                /> */}
              </>
            )}
            <Textfield label="Meetup Name" name="meetupName" />
            <Textarea label="Description" name="description" />

            {/* <fieldset className=" flex justify-center">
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
            </fieldset> */}
          </div>
        </FormProvider>
      </div>
    </div>
  );
};

export default CreateMeetupNow;
