import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { SPACE_USER_TYPE, TENANT_USER_TYPE } from "data/users";
import { useParams } from "next/navigation";
import React from "react";
import styles from "./ParticipantAccess.module.scss";
import { RoleType } from "@type/graphql";

const ParticipantAccess = () => {
  const { space, room, meetup } = useParams();
  const isSpace = space !== "home";
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;

  const role = isSpace ? SPACE_USER_TYPE : TENANT_USER_TYPE;
  const onChange = (fieldName: string, fieldValue: string) => {
    console.log("onChange", fieldName, fieldValue);
  };
  return (
    <div>
      <h3 className={styles.participantAccessTitle}>Participant Access</h3>
      <div className={styles.participantAccessContainer}>
        {!isRoom && !isMeetup && (
          <SingleAccess
            name="Create Rooms"
            inputName="participantAccess.creatingRoom"
            value={RoleType.User}
            onChange={onChange}
            role={role}
          />
        )}

        <SingleAccess
          name="Publish Post"
          inputName="participantAccess.publishingPosts"
          value={RoleType.User}
          onChange={onChange}
          role={role}
        />
        <SingleAccess
          name="Library Collections"
          inputName="participantAccess.libraryCollection"
          value={RoleType.User}
          onChange={onChange}
          role={role}
        />
        <SingleAccess
          name="Invite Participants"
          inputName="participantAccess.invitingParticipants"
          value={RoleType.User}
          onChange={onChange}
          role={role}
        />
        {!isMeetup && (
          <SingleAccess
            name="create Meetups"
            inputName="participantAccess.creatingMeetups"
            value={RoleType.User}
            onChange={onChange}
            role={role}
          />
        )}
        <SingleAccess
          name="Apps"
          inputName="participantAccess.apps"
          value={RoleType.User}
          onChange={onChange}
          role={role}
        />
      </div>
    </div>
  );
};

type SingleAccessProps = {
  name: string;
  value: string;
  inputName: string;
  role: Option[];
  onChange: (inputName: string, inputValue: string) => void;
};

const SingleAccess = ({
  name,
  value,
  inputName,
  onChange,
  role,
}: SingleAccessProps) => {
  return (
    <div className={styles.participantAccessContainer__singleParticipant}>
      <label>{name}</label>
      <Dropdown
        name={inputName}
        // value={value}
        options={TENANT_USER_TYPE}
        label="Role"
        showPlaceholderLabel={false}
      />
    </div>
  );
};

export default ParticipantAccess;
