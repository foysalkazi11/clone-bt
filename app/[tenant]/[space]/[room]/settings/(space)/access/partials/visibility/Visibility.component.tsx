"use client";

import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";
import styles from "./Visibility.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { ParticipantsSettingsInput } from "@type/graphql";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import { useParams } from "next/navigation";
import useEditSpace from "hooks/api/useEditSpace";
import { useFormContext } from "react-hook-form";

interface ParticipantProps {
  params: Params;
}

const Visibility = () => {
  const params: Params = useParams();
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();
  // const { participantsSettings: settings } = space;
  const { handleEditSpace } = useEditSpace();
  // const onSettingChange = async (
  //   e: React.ChangeEvent<HTMLInputElement>,
  //   key: keyof ParticipantsSettingsInput,
  // ) => {
  //   dispatch({
  //     type: "SET_SPACE",
  //     payload: {
  //       ...space,
  //       participantsSettings: {
  //         ...space.participantsSettings,
  //         [key]: e.target.checked,
  //       },
  //     },
  //   });
  //   await handleEditSpace({
  //     editId: params.space,
  //     editableObject: {
  //       participantsSettings: {
  //         chatHistory: settings.chatHistory,
  //         directMessage: settings.directMessage,
  //         meetCall: settings.meetCall,
  //         location: settings.location,
  //         profileView: settings.profileView,
  //         [key]: e.target.checked,
  //       },
  //     },
  //   });
  // };

  return (
    <SpaceWrapper>
      <div>
        <div className={styles.participant}>
          <h3 className={styles.participant__title}>Profile Visibility</h3>
          <fieldset className={styles.participant__field}>
            <label>Participant Profiles</label>
            <Togglebutton
              // checked={settings.profileView}
              // onChange={(e) => onSettingChange(e, "profileView")}
              name="profileVisibility.isTurnedOn"
            />
          </fieldset>
          <fieldset className={styles.participant__detail}>
            <label>
              Latest Post and Content
              <Checkbox
                // checked={settings.chatHistory}
                // onChange={(e) => onSettingChange(e, "chatHistory")}
                name="profileVisibility.latestPostAndContent"
              />
            </label>
            <label>
              Direct Message
              <Checkbox
                // checked={settings.directMessage}
                // onChange={(e) => onSettingChange(e, "directMessage")}
                name="profileVisibility.directMessage"
              />
            </label>
            <label>
              Direct Meet
              <Checkbox
                // checked={settings.meetCall}
                // onChange={(e) => onSettingChange(e, "meetCall")}
                name="profileVisibility.directMeet"
              />
            </label>
            <label>
              Location
              <Checkbox
                // checked={settings.location}
                // onChange={(e) => onSettingChange(e, "location")}
                name="profileVisibility.location"
              />
            </label>
          </fieldset>
        </div>
      </div>
    </SpaceWrapper>
  );
};

export default Visibility;
