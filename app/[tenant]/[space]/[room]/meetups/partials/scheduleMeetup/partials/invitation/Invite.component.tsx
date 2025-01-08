import React, { useEffect, useMemo, useRef, useState } from "react";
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
import { useMutation, useQuery } from "@apollo/client";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { useParams } from "next/navigation";
import useDebounce from "hooks/useDebounce";
import useToGetMentionList from "hooks/api/useToGetMentionList";
import {
  CREATE_MEET_INVITE,
  GET_A_SCHEDULE_MEETUP_INVITE_LIST,
  SEND_MESSAGES_TO_MEET_PARTICIPANTS,
} from "@graphql/meetup.graphql";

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
  const editorRef = useRef<EditorRef>(null);
  const [loading, setLoading] = React.useState(false);
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  const debounceValue = useDebounce(inputValue, 300);
  const { data } = useToGetMentionList(debounceValue, true, "home");
  const [handleMeetupInvite] = useMutation(CREATE_MEET_INVITE);
  const [handleResendMessageToMeetupInvite] = useMutation(
    SEND_MESSAGES_TO_MEET_PARTICIPANTS,
  );

  const [rowSelection, setRowSelection] = React.useState({});

  const { data: scheduleMeetingInviteListData } = useQuery(
    GET_A_SCHEDULE_MEETUP_INVITE_LIST,
    {
      variables: { meetId: editMeetupId },
      skip: !editMeetupId,
      fetchPolicy: "cache-and-network",
    },
  );

  // selected user
  const [selectedEntry] = useMemo(() => {
    // Get keys from myObj
    const keysToSelect = Object.keys(rowSelection);
    // Filter myArr based on keys from myObj
    const selected =
      scheduleMeetingInviteListData?.getAMeetInfo?.scheduleMeetMembers?.filter(
        (item, index) => keysToSelect.includes(index.toString()),
      );
    // Filter out unselected entries
    // const unSelected =
    //   scheduleMeetingInviteListData?.getAMeetInfo?.scheduleMeetMembers?.filter(
    //     (item, index) => !keysToSelect.includes(index.toString()),
    //   );
    return [selected];
  }, [
    rowSelection,
    scheduleMeetingInviteListData?.getAMeetInfo?.scheduleMeetMembers,
  ]);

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
    //console.log({ content, editId });
    if (!selectedUsers.length && !selectedEntry?.length)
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
      if (selectedUsers.length) {
        await handleMeetupInvite({
          variables: {
            input: {
              meetId: editMeetupId,
              scheduleMeetMembers: selectedUsers?.map((user) => ({
                email: user?.email || "",
                userId: user?._id || null,
                message: content.plainContent || "",
                plainContent: content.plainContent || "",
                content: content.content || "",
                files: content.files || "",
                linkUrls: content.linkUrls || "",
              })),
            },
          },
        });
      }
      if (selectedEntry?.length) {
        await handleResendMessageToMeetupInvite({
          variables: {
            input: {
              meetId: editMeetupId,
              scheduleMeetMembers: selectedEntry?.map((user) => ({
                email: user?.email || "",
                userId: user?.userId?._id || null,
                message: content.plainContent || "",
                plainContent: content.plainContent || "",
                content: content.content || "",
                files: content.files || "",
                linkUrls: content.linkUrls || "",
              })),
            },
          },
        });
        setRowSelection({});
      }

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

      <SentInvite
        editMeetupId={editMeetupId}
        rowSelection={rowSelection}
        setRowSelection={setRowSelection}
        getAMeetInfo={scheduleMeetingInviteListData?.getAMeetInfo}
      />
    </div>
  );
};

export default Invite;
