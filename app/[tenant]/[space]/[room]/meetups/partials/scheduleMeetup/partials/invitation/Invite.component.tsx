import React, { useEffect, useRef } from "react";
import styles from "./Invite.module.scss";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import MessageForm, {
  MessageContent,
} from "@atomic/molecules/Editor/Message/Message.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import SentInvite from "../sentInvitationList/SentInvite.component";
import notification from "@atomic/atoms/Notification.component";
import { CreateEditMeetStreamInput } from "@type/graphql";
import useUpdateMeetStream from "hooks/api/useUpdateMeetStatus";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { MeetupUpdateInput } from "@av-meetup-core/types/meetup-input.types";
import { useToUpdateMeetup } from "hooks/api/meetup/useToCreateNewMeetup";

type InviteProps = {
  handleInviteSubmit: (value: any) => void;
  role?: Option[];
  inviteSubmittedLoading?: boolean;
  selectedUsers?: any[];
  setSelectedUsers?: React.Dispatch<React.SetStateAction<any[]>>;
  editMeetupId?: string;
};

const Invite = ({
  handleInviteSubmit = () => {},
  role = [],
  inviteSubmittedLoading = false,
  selectedUsers = [],
  setSelectedUsers = () => {},
  editMeetupId = "",
}: InviteProps) => {
  const [toggler, setToggler] = React.useState(true);
  const editorRef = useRef<EditorRef>(null);
  const handleUpdateMeetupStream = useUpdateMeetStream();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const handleUpdateMeetup = useToUpdateMeetup();
  const [loading, setLoading] = React.useState(false);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current?.setPlaceholder("Optional message");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorRef.current]);
  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    //  setSelected(DEFAULT_SELECTED);
  };

  const messagePostHandler = async (
    content: MessageContent,
    editId: string,
  ) => {
    //  handlePost(content, editId);
    //console.log(content, editId);
    if (!editMeetupId)
      return notification("error", "No meetup found for send invite");

    try {
      setLoading(true);
      const dataToSendForEdit: MeetupUpdateInput = {
        participants: selectedUsers?.map((user) => ({
          email: user?.email || "",
          // _id: user?._id,
          displayName: user?.displayName || [],
          image: user?.image || "",
        })),
        id: editMeetupId,
      };
      await handleUpdateMeetup(dataToSendForEdit);

      const inputEditStream: CreateEditMeetStreamInput = {
        scheduleMeetMembers: selectedUsers?.map((user) => ({
          email: user?.email || "",
          userId: user?._id,
          message: content.plainContent || "",
        })),
      };
      await handleUpdateMeetupStream(
        {
          createEditMeetStream: inputEditStream,
          editId: editMeetupId,
        },
        handleToUpdateCacheMessage,
      );
      setLoading(false);
      handleReset();
      setSelectedUsers([]);
      notification("success", "Initiated successfully");
    } catch (error) {
      setLoading(false);
      notification("error", "Failed to invite");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.inviteTabContainer}>
      <SearchParticipantWithCheckbox
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
        showIncludeMe
        spaceId="home"
        tagAndInputInSameRow
      />
      {/* <Textarea label="Message" name="message" /> */}
      <MessageForm
        ref={editorRef}
        onClick={messagePostHandler}
        loading={loading}
      />

      <SentInvite editMeetupId={editMeetupId} />
    </div>
  );
};

export default Invite;
