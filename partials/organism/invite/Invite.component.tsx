import React from "react";
import styles from "./Invite.module.scss";
import SentInvite from "./sentInvite/SentInvite.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import InviteUser from "./InviteUser/InviteUser.component";
import SearchParticipantWithCheckbox from "../Mention/SearchParticipantWithCheckbox.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";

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

  return (
    <div className={styles.inviteTabContainer}>
      <SearchParticipantWithCheckbox
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
        showIncludeMe
        spaceId="home"
      />
      <Textarea label="Message" name="message" />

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
