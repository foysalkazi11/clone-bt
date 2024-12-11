import React, { useEffect, useRef } from "react";
import styles from "./Invite.module.scss";
import SentInvite from "./sentInvite/SentInvite.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import InviteUser from "./InviteUser/InviteUser.component";
import SearchParticipantWithCheckbox from "../Mention/SearchParticipantWithCheckbox.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";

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
      {/* <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Invite"
          rightToggleHeading="Sent"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
      </div>

      {toggler ? (
        <InviteUser
          handleInviteSubmit={handleInviteSubmit}
          role={role}
          inviteLabel="space"
          inviteSubmittedLoading={inviteSubmittedLoading}
        />
      ) : (
        <SentInvite />
      )} */}
    </div>
  );
};

export default Invite;
