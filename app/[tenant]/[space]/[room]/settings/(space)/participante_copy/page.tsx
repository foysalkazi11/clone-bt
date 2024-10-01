"use client";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";

import styles from "./page.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useMutation } from "@apollo/client";
import { EDIT_SPACE } from "@graphql/space.graphql";
import { ParticipantsSettingsInput } from "@type/graphql";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import { useRouter } from "next/navigation";

interface ParticipantProps {
  params: Params;
}

const ParticipantSettings = (props: ParticipantProps) => {
  const { params } = props;
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();

  const { participantsSettings: settings } = space;

  const router = useRouter();
  const [changeSettings] = useMutation(EDIT_SPACE, {
    onCompleted() {
      router.refresh();
    },
  });

  const onSettingChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: keyof ParticipantsSettingsInput,
  ) => {
    dispatch({
      type: "SET_SPACE",
      payload: {
        ...space,
        participantsSettings: {
          ...space.participantsSettings,
          [key]: e.target.checked,
        },
      },
    });
    await changeSettings({
      variables: {
        data: {
          editId: params.space,
          editableObject: {
            participantsSettings: {
              chatHistory: settings.chatHistory,
              directMessage: settings.directMessage,
              meetCall: settings.meetCall,
              location: settings.location,
              profileView: settings.profileView,
              [key]: e.target.checked,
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
            <Togglebutton
              checked={settings.profileView}
              onChange={(e) => onSettingChange(e, "profileView")}
            />
          </fieldset>
          <fieldset className={styles.participant__detail}>
            <label>
              Chat History
              <Checkbox
                checked={settings.chatHistory}
                onChange={(e) => onSettingChange(e, "chatHistory")}
              />
            </label>
            <label>
              Direct Message
              <Checkbox
                checked={settings.directMessage}
                onChange={(e) => onSettingChange(e, "directMessage")}
              />
            </label>
            <label>
              Meet Call
              <Checkbox
                checked={settings.meetCall}
                onChange={(e) => onSettingChange(e, "meetCall")}
              />
            </label>
            <label>
              Location
              <Checkbox
                checked={settings.location}
                onChange={(e) => onSettingChange(e, "location")}
              />
            </label>
          </fieldset>
        </div>
      </div>
    </SpaceWrapper>
  );
};

export default ParticipantSettings;
