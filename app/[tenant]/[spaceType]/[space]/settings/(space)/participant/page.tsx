"use client";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";

import styles from "./page.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useMutation } from "@apollo/client";
import { EDIT_SPACE } from "@graphql/space.graphql";
import { CreateEditSpace, ParticipantsSettingsInput } from "@type/graphql";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";

interface ParticipantProps {
  params: Params;
}

const ParticipantSettings = (props: ParticipantProps) => {
  const { params } = props;
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();

  const [changeSettings] = useMutation(EDIT_SPACE);
  const onSettingChange = async (e: React.ChangeEvent<HTMLInputElement>, key: keyof ParticipantsSettingsInput) => {
    dispatch({
      type: "SET_SPACE",
      payload: {
        ...space,
        [key]: e.target.checked,
      },
    });
    await changeSettings({
      variables: {
        data: {
          editId: params.space,
          editableObject: {
            participantsSettings: {
              chatHistory: false,
              directMessage: false,
              meetCall: false,
              location: false,
              profileView: false,
              [key]: e.target.checked!,
            },
          },
        },
      },
    });
  };

  return (
    <SpaceWrapper>
      <div>
        <Actionbar title="Participant" />
        <div className={styles.participant}>
          <h5 className={styles.participant__title}>Participant Visibility</h5>
          <fieldset className={styles.participant__field}>
            <label>Participant Profiles</label>
            <Togglebutton />
          </fieldset>
          <fieldset className={styles.participant__detail}>
            <label>
              Chat History
              <Checkbox onChange={(e) => onSettingChange(e, "chatHistory")} />
            </label>
            <label>
              Direct Message
              <Checkbox onChange={(e) => onSettingChange(e, "directMessage")} />
            </label>
            <label>
              Meet Call
              <Checkbox onChange={(e) => onSettingChange(e, "meetCall")} />
            </label>
            <label>
              Location
              <Checkbox onChange={(e) => onSettingChange(e, "location")} />
            </label>
          </fieldset>
        </div>
      </div>
    </SpaceWrapper>
  );
};

export default ParticipantSettings;
