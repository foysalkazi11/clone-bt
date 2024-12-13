import React, { useEffect, useRef } from "react";
import styles from "./Invite.module.scss";

import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";

import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import SentInvite from "../sentInvitationList/SentInvite.component";

type InviteProps = {
  handleInviteSubmit: (value: any) => void;
  role?: Option[];
  inviteSubmittedLoading?: boolean;
  selectedUsers?: any[];
  setSelectedUsers?: React.Dispatch<React.SetStateAction<any[]>>;
};

const Invite = ({
  handleInviteSubmit = () => {},
  role = [],
  inviteSubmittedLoading = false,
  selectedUsers = [],
  setSelectedUsers = () => {},
}: InviteProps) => {
  const [toggler, setToggler] = React.useState(true);
  const editorRef = useRef<EditorRef>(null);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current?.setPlaceholder("Optional message");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorRef.current]);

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
      <MessageForm ref={editorRef} onClick={() => {}} />

      <SentInvite />
    </div>
  );
};

export default Invite;
