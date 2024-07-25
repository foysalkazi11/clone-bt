import { useQuery } from "@apollo/client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { CollectionHeader } from "@atomic/molecules/Collections/Collections.component";
import AbsolutePanelPanel from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import {
  InviteForm,
  UseData,
} from "@atomic/organism/invite/InviteUser/InviteUser.component";
import { faUsers } from "@fortawesome/pro-light-svg-icons";
import { GET_USERS_FOR_SPACE_INVITE_LIST } from "@graphql/tenant.graphql";
import { SPACE_USER_TYPE } from "data/users";
import React from "react";
import styles from "./ParticipantList.module.scss";
import { GetUsersForSpaceInviteListQuery, RoleType } from "@type/graphql";
import getUserName from "utils/string/userName";

type TSingleParticipant =
  GetUsersForSpaceInviteListQuery["getUsersForSpaceInviteList"][number];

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
  const { data, loading } = useQuery(GET_USERS_FOR_SPACE_INVITE_LIST, {
    variables: {
      input: {
        spaceId: "home",
        meetupId: "",
        roomId: "",
        searchTerm: "",
      },
    },
  });

  // console.log(selectedUser);
  const isUserExistWithinSelected = (email: string) => {
    return selectedUser.find((item) => item?.email === email);
  };

  const addUser = (participant: TSingleParticipant) => {
    const { role, email, _id, image } = participant;
    const name = getUserName(participant);
    const value: UseData = {
      email,
      message: "",
      role: RoleType.Participant,
      image: image || "",
      name,
      _id,
    };

    if (isUserExistWithinSelected(email)) {
      handleRemoveSelectUser(value);
    } else {
      setSelectedUser((pre) => [...pre, value]);
    }
  };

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
          title="Participants"
          icon={faUsers}
        />

        {data?.getUsersForSpaceInviteList?.map((participant) => {
          const isSelected = isUserExistWithinSelected(participant.email);
          const participantName = getUserName(participant);
          return (
            <SingleParticipantWithCheckbox
              key={participant._id}
              participant={participant}
              isSelectedUser={!!isSelected}
              addUser={addUser}
              participantName={participantName}
              // selectedUser={selectedUser}
              // setSelectedUser={setSelectedUser}
              // handleRemoveSelectUser={handleRemoveSelectUser}
            />
          );
        })}
      </AbsolutePanelPanel>
    </div>
  );
};

type SingleParticipantWithCheckboxProps = {
  participant: TSingleParticipant;
  isSelectedUser: boolean;
  addUser: (participant: TSingleParticipant) => void;
  participantName: string;
  // selectedUser: UseData[];
  // setSelectedUser: React.Dispatch<React.SetStateAction<UseData[]>>;
  // handleRemoveSelectUser: (value: UseData) => void;
};

const SingleParticipantWithCheckbox = ({
  participant,
  isSelectedUser,
  addUser,
  participantName,
}: SingleParticipantWithCheckboxProps) => {
  return (
    <div className={styles.singleParticipantWithCheckBox}>
      <Checkbox
        checked={isSelectedUser}
        onChange={() => addUser(participant)}
      />
      <p>{participantName}</p>
    </div>
  );
};

export default ParticipantList;
