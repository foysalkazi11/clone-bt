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
import { useMeetup } from "@av-meetup-react/contexts";
import { CreateMeetupInput, MeetupUpdateInput } from "@av-meetup-core/types";
import notification from "@atomic/atoms/Notification.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { MEETUP_NOW_INVITES, MeetupNowInvitesType } from "data/spaces";
import { useMutation } from "@apollo/client";
import { CREATE_NEW_MEET_FOR_STREAM } from "@graphql/meetup.graphql";
import {
  CreateEditMeetStreamInput,
  MeetForStreamInput,
  MeetStatusEnum,
  MeetupTypeEnum,
  MeetUsersTypeEnum,
  // UserProfile,
} from "@type/graphql";
//import { handleToUpdateCacheMessage } from "@graphql/cache/_thread";
import { useUser } from "context/Auth.context";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { AVMeetupType } from "@av-meetup-core/enums";
import MentionInput from "@atomic/organism/Mention/Mention.component";
import {
  useToCreateNewMeetup,
  useToCreateNewMeetupForStream,
  useToUpdateMeetup,
} from "hooks/api/meetup/useToCreateNewMeetup";
import { useMeetupContext } from "context/Meetup.context";
import useUpdateMeetStream from "hooks/api/useUpdateMeetStatus";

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
  const { space, room, tenant } = useParams();
  const { id: userId } = useUser();
  const { actions, service } = useMeetup();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const [crateMeetupLoading, setCreateMeetupLoading] = React.useState(false);
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]); // Selected users
  const handleCreateNewMeetup = useToCreateNewMeetup();
  const handleUpdateMeetup = useToUpdateMeetup();
  const handleUpdateMeetupStream = useUpdateMeetStream();
  const handleCreateMeetupForStream = useToCreateNewMeetupForStream();
  const { currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;
  // const currentMeetup = React.useMemo(
  //   () => currentMeetups?.findMeetup(editMeetupId),
  //   [currentMeetups, editMeetupId],
  // );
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
      const response = editMeetupId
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
      <MeetupHeader title="Meet Now" onBack={handleChangePanel} />
      <div className={styles.meetups__content}>
        <FormProvider {...methods}>
          <form
            className={styles.meetups__formContainer}
            onSubmit={methods.handleSubmit(handleCreateMeetup)}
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
              <MentionInput
                selectedUsers={selectedUsers}
                setSelectedUsers={setSelectedUsers}
              />
            )}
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
