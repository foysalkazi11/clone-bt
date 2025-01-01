import React, { useEffect, useRef, useState } from "react";
import styles from "./Invite.module.scss";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import MessageForm, {
  MessageContent,
} from "@atomic/molecules/Editor/Message/Message.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import SentInvite from "../sentInvitationList/SentInvite.component";
import notification from "library/notification";
import { CreateEditMeetStreamInput } from "@type/graphql";
import useUpdateMeetStream from "hooks/api/useUpdateMeetStatus";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { MeetupUpdateInput } from "@av-meetup-core/types/meetup-input.types";
import { useToUpdateMeetup } from "hooks/api/meetup/useToCreateNewMeetup";
import { useMutation } from "@apollo/client";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { useParams } from "next/navigation";
import useDebounce from "hooks/useDebounce";
import useToGetMentionList from "hooks/api/useToGetMentionList";
import { CREATE_MEET_INVITE } from "@graphql/meetup.graphql";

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
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  const debounceValue = useDebounce(inputValue, 300);
  const { data } = useToGetMentionList(debounceValue, true, "home");
  const [handleMeetupInvite] = useMutation(CREATE_MEET_INVITE);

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
    if (!selectedUsers.length)
      return notification("error", "No users selected");
    if (!editMeetupId)
      return notification("error", "No meetup found for send invite");

    try {
      setLoading(true);
      // const dataToSendForEdit: MeetupUpdateInput = {
      //   participants: selectedUsers?.map((user) => ({
      //     email: user?.email || "",
      //     // _id: user?._id,
      //     displayName: user?.displayName || [],
      //     image: user?.image || "",
      //   })),
      //   id: editMeetupId,
      // };
      // await handleUpdateMeetup(dataToSendForEdit);

      // const inputEditStream: CreateEditMeetStreamInput = {
      //   scheduleMeetMembers: selectedUsers?.map((user) => ({
      //     email: user?.email || "",
      //     userId: user?._id,
      //     message: content.plainContent || "",
      //   })),
      // };
      // await handleUpdateMeetupStream(
      //   {
      //     createEditMeetStream: inputEditStream,
      //     editId: editMeetupId,
      //   },
      //   handleToUpdateCacheMessage,
      // );
      await handleMeetupInvite({
        variables: {
          input: {
            meetId: editMeetupId,
            scheduleMeetMembers: selectedUsers?.map((user) => ({
              email: user?.email || "",
              userId: user?._id || null,
              message: content.plainContent || "",
            })),
          },
        },
      });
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
        // showIncludeMe
        // spaceId="home"
        tagAndInputInSameRow
        users={data?.getUserMentionList}
        inputValue={inputValue}
        setInputValue={setInputValue}
        canEnterUserWithoutLists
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
