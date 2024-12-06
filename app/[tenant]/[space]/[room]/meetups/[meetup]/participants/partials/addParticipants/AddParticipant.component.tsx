import MentionInput from "@atomic/organism/Mention/Mention.component";
import React from "react";
import { ParticipantPanel } from "../participants/Participants.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";

type AddParticipantProps = {
  chatId: string;
  changePanel: (panel: ParticipantPanel) => void;
};

const AddParticipant = ({ changePanel, chatId }: AddParticipantProps) => {
  const [selectedUsers, setSelectedUsers] = React.useState<UserProfile[]>([]);
  return (
    <React.Fragment>
      <Actionbar
        onCustomBack={() => changePanel("participants")}
        title="Participants"
      >
        {/* <IconButton
                onClick={() => changePanel("addParticipants")}
                className="mr-10"
                variant="outline"
                icon={faPlus}
                />
                <IconButton variant="outline" icon={faMagnifyingGlass} /> */}
      </Actionbar>
      <MentionInput
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
        showIncludeMe
      />
    </React.Fragment>
  );
};

export default AddParticipant;
