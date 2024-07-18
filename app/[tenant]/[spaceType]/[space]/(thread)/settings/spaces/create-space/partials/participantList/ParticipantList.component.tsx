import { CollectionHeader } from "@atomic/molecules/Collections/Collections.component";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import {
  InviteForm,
  UseData,
} from "@atomic/organism/invite/InviteUser/InviteUser.component";
import { faUsers } from "@fortawesome/pro-light-svg-icons";
import { SPACE_USER_TYPE } from "data/users";
import React from "react";

type ParticipantListProps = {
  selectedUser?: UseData[];
  setSelectedUser?: React.Dispatch<React.SetStateAction<UseData[]>>;
  handleRemoveSelectUser?: (value: UseData) => void;
  toggleParticipantListPanel?: () => void;
  isOpenParticipantListPanel?: boolean;
};

const ParticipantList = ({
  selectedUser = [],
  setSelectedUser = () => {},
  handleRemoveSelectUser = () => {},
  isOpenParticipantListPanel = false,
  toggleParticipantListPanel = () => {},
}: ParticipantListProps) => {
  return (
    <div>
      <InviteForm
        // handleInviteSubmit={handleInviteSubmit}
        // role={role}
        // inviteSubmittedLoading={inviteSubmittedLoading}
        // messageBoxPlacement={messageBoxPlacement}
        role={SPACE_USER_TYPE}
        inviteLabel={"space"}
        spaceId={"home"}
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
        handleRemoveSelectUser={handleRemoveSelectUser}
      />

      <AbsolutePanelPanel
        open={isOpenParticipantListPanel}
        onToggle={toggleParticipantListPanel}
        onOpen={() => toggleParticipantListPanel}
        direction="right"
        always={false}
        icon={faUsers}
      >
        <CollectionHeader
          isOpenCollectionForm={true}
          onClosePanel={toggleParticipantListPanel}
        />
      </AbsolutePanelPanel>
    </div>
  );
};

export default ParticipantList;
