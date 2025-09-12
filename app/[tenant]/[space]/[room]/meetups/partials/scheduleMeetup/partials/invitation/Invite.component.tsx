import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Invite.module.scss";
import MessageForm, {
  MessageContent,
} from "@atomic/molecules/Editor/Message/Message.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import SentInvite from "../sentInvitationList/SentInvite.component";
import notification from "library/notification";
import { useMutation, useQuery } from "@apollo/client";
import useDebounce from "hooks/useDebounce";
import useToGetMentionList from "hooks/api/useToGetMentionList";
import {
  GET_A_SCHEDULE_MEETUP_INVITE_LIST,
  SEND_MESSAGES_TO_MEET_PARTICIPANTS,
} from "@graphql/meetup.graphql";
import Button from "@atomic/ui/button/default/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import {
  CreateMeetInviteInput,
  GetAScheduleMeetupInviteListQuery,
} from "@type/graphql";
import useCreateNewMeetingInvite from "hooks/api/meetup/useCreateNewMeetingInvite";
import useInviteList from "hooks/interface/useInviteList";

type InviteProps = {
  handleInviteSubmit: (value: any) => void;
  role?: Option[];
  inviteSubmittedLoading?: boolean;
  selectedUsers?: any[];
  setSelectedUsers?: React.Dispatch<React.SetStateAction<any[]>>;
  editMeetupId?: string;
  message?: string;
  scheduleMeetingInviteListData: GetAScheduleMeetupInviteListQuery | undefined;
};

const Invite = ({
  handleInviteSubmit = () => {},
  role = [],
  inviteSubmittedLoading = false,
  selectedUsers = [],
  setSelectedUsers = () => {},
  editMeetupId = "",
  message = "",
  scheduleMeetingInviteListData,
}: InviteProps) => {
  const editorRef = useRef<EditorRef>(null);
  const editorRefInvite = useRef<EditorRef>(null);
  const [inviteLoading, setInviteLoading] = React.useState(false);
  const [resendMessageLoading, setResendMessageLoading] = React.useState(false);
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  const debounceValue = useDebounce(inputValue, 300);
  // const { data } = useToGetMentionList(
  //   debounceValue,
  //   true,
  //   "home",
  //   editMeetupId || "",
  // );
  // Use the hook with default options
  const {
    users: userlist,
    loading: userlistLoading,
    error,
    searchUsers,
    clearResults,
  } = useInviteList(debounceValue);
  const [handleResendMessageToMeetupInvite] = useMutation(
    SEND_MESSAGES_TO_MEET_PARTICIPANTS,
  );
  const [rowSelection, setRowSelection] = React.useState({});
  const [messageParticipant, setMessageParticipant] = React.useState(false);

  const createMeetingInvite = useCreateNewMeetingInvite();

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

  const inviteSubmit = async (
    content: MessageContent = {} as MessageContent,
  ) => {
    if (!selectedUsers.length)
      return notification("error", "No users selected");
    if (!editMeetupId)
      return notification("error", "No meetup found for send invite");

    try {
      setInviteLoading(true);

      await createMeetingInvite({
        meetId: editMeetupId,
        scheduleMeetMembers: selectedUsers?.map((user) => ({
          email: user?.email || "",
          userId: user?._id || null,
          message,
          plainContent: content?.plainContent || message,
          content: content?.content || "",
          files: content?.files || [],
          linkUrls: content?.linkUrls || [],
        })),
      });

      setInviteLoading(false);
      handleResetInvite();
      setSelectedUsers([]);
      notification("success", "Initiated successfully");
    } catch (error) {
      setInviteLoading(false);
      notification("error", "Failed to invite");
      console.error(error);
    } finally {
      setInviteLoading(false);
    }
  };

  const messagePostHandler = async (
    content: MessageContent,
    editId: string,
  ) => {
    if (!selectedEntry?.length)
      return notification("error", "No users selected");
    if (!editMeetupId)
      return notification("error", "No meetup found for send invite");

    try {
      setResendMessageLoading(true);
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

      setResendMessageLoading(false);
      handleReset();
      // setSelectedUsers([]);
      notification("success", "Initiated successfully");
    } catch (error) {
      setResendMessageLoading(false);
      notification("error", "Failed to invite");
      console.error(error);
    } finally {
      setResendMessageLoading(false);
    }
  };

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current?.setPlaceholder("Write a message...");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorRef.current]);
  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    //  setSelected(DEFAULT_SELECTED);
  };
  useEffect(() => {
    if (editorRefInvite.current) {
      editorRefInvite.current?.setPlaceholder("Invite message...");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorRefInvite.current]);

  const handleResetInvite = () => {
    editorRefInvite.current?.setPlaceholder("Invite message...");
    editorRefInvite.current?.reset();
    //  setSelected(DEFAULT_SELECTED);
  };

  return (
    <div className={styles.inviteTabContainer}>
      <div>
        {messageParticipant || selectedEntry?.length ? (
          <MessageForm
            ref={editorRef}
            onClick={messagePostHandler}
            loading={resendMessageLoading}
          />
        ) : (
          <>
            <SearchParticipantWithCheckbox
              selectedUsers={selectedUsers}
              setSelectedUsers={setSelectedUsers}
              // showIncludeMe
              // spaceId="home"
              tagAndInputInSameRow
              users={userlist}
              inputValue={inputValue}
              setInputValue={setInputValue}
              canEnterUserWithoutLists
            />
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center gap-2 ">
                <IconButton
                  icon={faPlus}
                  size={20}
                  variant="secondary"
                  onClick={() => setMessageParticipant((pre) => !pre)}
                />
                <span
                  className={styles.inviteTabContainer__smallText}
                >{`${messageParticipant ? "Add" : "Message"} Participants`}</span>
              </div>
              <Button
                type="button"
                align="center"
                variant="contained"
                color="secondary"
                butSize="md"
                onClick={() => inviteSubmit()}
                disabled={inviteLoading}
                className="text-center"
              >
                {inviteLoading ? <Spinner variant="white" /> : "Send Invite"}
              </Button>
            </div>
          </>
        )}

        {messageParticipant && (
          <div className="flex items-center gap-2 mt-5">
            <IconButton
              icon={faPlus}
              size={20}
              variant="secondary"
              onClick={() => setMessageParticipant((pre) => !pre)}
            />
            <span
              className={styles.inviteTabContainer__smallText}
            >{`${messageParticipant ? "Add" : "Message"} Participants`}</span>
          </div>
        )}
        {/* <Button
          type="button"
          align="center"
          variant="contained"
          color="secondary"
          // width={42}
          // height={42}
          // onClick={methods.handleSubmit(onSubmit)}
          className={styles.suggestionInputContainer__submitBtn}
          
        >
          <Icon icon={faPlus} size={24} />
        </Button> */}
      </div>

      {/* <Textarea label="Message" name="message" /> */}

      {/* {selectedEntry?.length ? (
        <MessageForm
          ref={editorRef}
          onClick={messagePostHandler}
          loading={resendMessageLoading}
        />
      ) : null} */}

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
