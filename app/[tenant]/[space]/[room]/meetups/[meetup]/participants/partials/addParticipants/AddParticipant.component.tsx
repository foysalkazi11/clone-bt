import MentionInput from "@atomic/organism/Mention/Mention.component";
import React, { useState } from "react";
import { ParticipantPanel } from "../participants/Participants.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import styles from "./AddParticipant.module.scss";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import Button from "@atomic/atoms/Button/Button.component";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import { useMeetup } from "@av-meetup-react/contexts";
import { useMeetupContext } from "context/Meetup.context";
import useUpdateMeetStream from "hooks/api/useUpdateMeetStatus";
import { CreateEditMeetStreamInput } from "@type/graphql";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import notification from "library/notification";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import useDebounce from "hooks/useDebounce";
import useToGetMentionList from "hooks/api/useToGetMentionList";
import { useMutation } from "@apollo/client";
import { ADD_NEW_PARTICIPANT_TO_DIRECT_MEET } from "@graphql/meetup.graphql";

type AddParticipantProps = {
  chatId: string;
  changePanel: (panel: ParticipantPanel) => void;
};

const AddParticipant = ({ changePanel, chatId }: AddParticipantProps) => {
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  const { service } = useMeetup();
  const { meetupId } = useMeetupContext();
  const handleUpdateMeetupStream = useUpdateMeetStream();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const [loading, setLoading] = React.useState(false);
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  const debounceValue = useDebounce(inputValue, 300);
  const { data } = useToGetMentionList(debounceValue, true);
  const [addNewParticipantToDirectMeet] = useMutation(
    ADD_NEW_PARTICIPANT_TO_DIRECT_MEET,
  );

  const addNewParticipant = async () => {
    try {
      setLoading(true);
      await service?.addParticipant({
        meetupId,
        participants: selectedUsers?.map((user) => ({
          email: user?.email || "",
          userId: user?._id,
          displayName: user?.displayName || [],
          image: user?.image || "",
        })),
      });
      const input = selectedUsers?.map((user) => user?._id);

      if (chatId) {
        await addNewParticipantToDirectMeet({
          variables: {
            input: {
              meetId: meetupId,
              users: input,
            },
          },
        });
      } else {
        await handleUpdateMeetupStream(
          {
            createEditMeetStream: {
              scheduleMeetMembers: input,
            },
            editId: meetupId,
          },
          handleToUpdateCacheMessage,
        );
      }

      setLoading(false);
      notification("success", "Invitation sent");
      changePanel("participants");
    } catch (error) {
      setLoading(false);
      notification("error", "Failed to Invitation sent");
    }
  };
  return (
    <React.Fragment>
      <Actionbar
        onCustomBack={() => changePanel("participants")}
        title="Invite Participants"
      >
        {/* <IconButton
                onClick={() => changePanel("addParticipants")}
                className="mr-2"
                variant="outline"
                icon={faPlus}
                />
                <IconButton variant="outline" icon={faMagnifyingGlass} /> */}
      </Actionbar>
      <div className={styles.addParticipantContainer}>
        <SearchParticipantWithCheckbox
          selectedUsers={selectedUsers}
          setSelectedUsers={setSelectedUsers}
          //showIncludeMe
          inputLabel="Add Participants"
          tagAndInputInSameRow
          users={data?.getUserMentionList}
          inputValue={inputValue}
          setInputValue={setInputValue}
        />
        <Textarea label="Message" name="message" />

        <fieldset className=" flex justify-center mt-5">
          <Button
            type="button"
            align="center"
            variant="contained"
            color="primary"
            butSize="lg"
            disabled={loading}
            onClick={addNewParticipant}
          >
            {loading ? <Spinner variant="white" /> : "Send"}
          </Button>
        </fieldset>
      </div>
    </React.Fragment>
  );
};

export default AddParticipant;
