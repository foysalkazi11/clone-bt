import React, { Fragment, useEffect, useState } from "react";
import styles from "./MediaOptions.module.scss";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { SPACE_ACCESS } from "data/spaces";
import { useFormContext } from "react-hook-form";
import Group, {
  TSelectedCollection,
} from "@atomic/organism/Group/Group.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { useParams } from "next/navigation";
import GroupInput from "@atomic/organism/Mention/Group.component";
import MentionInput from "@atomic/organism/Mention/Mention.component";
import { SpaceAccessEnum } from "@type/graphql";
import { watch } from "fs";
import { useQuery } from "@apollo/client";
import { GET_ALL_GROUPS_FOR_A_TENANT } from "@graphql/collection.graphql";
import { GET_ALL_ADDED_MEMBER_OF_SHELF_CONTENT } from "@graphql/shelf.graphql";
import AddMember from "@atomic/organism/AddMember/AddMember.organism";
import { CONTENT_ACCESS } from "data/access";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";

interface IMediaOptionsForEditProps {
  mediaId: string;
  accessTypeState: [SpaceAccessEnum, Dispatch<SpaceAccessEnum>];
  participantsState: [any[], Dispatch<any[]>];
  groupsState: [any[], Dispatch<any[]>];
}
const MediaOptionsForEdit = (props: IMediaOptionsForEditProps) => {
  const { mediaId, accessTypeState, participantsState, groupsState } = props;
  const [accessType, setAccessType] = accessTypeState;
  const [participants, setParticipants] = participantsState;
  const [groups, setGroups] = groupsState;

  // const { data } = useQuery(GET_ALL_ADDED_MEMBER_OF_SHELF_CONTENT, {
  //   variables: {
  //     input: {
  //       mediaId: mediaId,
  //     },
  //   },
  //   skip: participants.length > 0,
  //   onCompleted: (data) => {
  //     if (data && data.getAllMembersOfAContent.length > 0) {
  //       setParticipants(data.getAllMembersOfAContent);
  //     }
  //   },
  // });

  return (
    <div className={styles.mediaOptionsEditContainer}>
      {/* <div>
        <h4 className={styles.mediaOptionsEditContainer__title}>
          Content Access
        </h4>
        <fieldset className={styles.mediaOptionsEditContainer__access}>
          <RadioButton
            className="mb-7"
            options={[
              SpaceAccessEnum.Public,
              SpaceAccessEnum.Private,
              SpaceAccessEnum.Secret,
            ]}
            selected={accessType}
            onChange={(e) => {
              console.log(e.target.value);
              setAccessType(e.target.value as SpaceAccessEnum);
            }}
          />
          {accessType !== SpaceAccessEnum.Public && (
            <Fragment>
              <MentionInput
                selectedUsers={participants}
                setSelectedUsers={setParticipants}
              />
              <GroupInput groups={groups} setGroups={setGroups} />
            </Fragment>
          )}
        </fieldset>
      </div> */}
      <fieldset className={styles.shelf__access}>
        <div className="flex items-center justify-between">
          <RadioButton
            size={10}
            options={CONTENT_ACCESS}
            selected={accessType}
            onChange={(e) => setAccessType(e.target.value as SpaceAccessEnum)}
          />
        </div>
        {accessType !== SpaceAccessEnum.Public && (
          <Fragment>
            <p className="mt-7 mb-2">Invite People and Groups</p>
            <AddMember
              className="mt-7"
              usersState={[participants, setParticipants]}
            />
          </Fragment>
        )}
      </fieldset>
      {/* {accessType === SpaceAccessEnum.Private && (
        <div>
          <h4 className={styles.mediaOptionsEditContainer__title}>Pricing</h4>
          <div className={styles.mediaOptionsEditContainer__pricingContainer}>
            <Textfield label="Cost" type="number" name="pricing.cost" />
            <Textfield label="Discount" type="number" name="pricing.discount" />
          </div>
        </div>
      )} */}
    </div>
  );
};

export default MediaOptionsForEdit;
