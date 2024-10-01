"use client";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";

import styles from "./page.module.scss";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import { useMutation } from "@apollo/client";
import { EDIT_SPACE } from "@graphql/space.graphql";
import { ParticipantsSettingsInput, StreamSettingsInput } from "@type/graphql";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import { useRouter } from "next/navigation";
import SettingPageWrapper from "../../../SettingPageWrapper";
import { faBarsStaggered } from "@fortawesome/pro-light-svg-icons";

const StreamsSettings = (props: { params: Params }) => {
  const { params } = props;
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();

  const { streamSettings: settings } = space;

  const router = useRouter();
  const [changeSettings] = useMutation(EDIT_SPACE, {
    onCompleted() {
      router.refresh();
    },
  });

  const onSettingChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: keyof StreamSettingsInput,
  ) => {
    dispatch({
      type: "SET_SPACE",
      payload: {
        ...space,
        streamSettings: {
          ...settings,
          [key]: e.target.checked,
        },
      },
    });
    await changeSettings({
      variables: {
        data: {
          editId: params.space,
          editableObject: {
            streamSettings: {
              ...settings,
              [key]: e.target.checked,
            },
          },
        },
      },
    });
  };

  return (
    <SpaceWrapper>
      <SettingPageWrapper
        headerProps={{
          middleIcon: faBarsStaggered,
          middleText: "Streams",
        }}
      >
        {/* <Actionbar title="Streams" /> */}
        <div className={styles.streams}>
          <h5 className={styles.streams__title}>Space Features</h5>
          <fieldset className={styles.streams__detail}>
            <label>
              Create Rooms
              <Togglebutton />
            </label>
            <label>
              Create Post
              <Togglebutton />
            </label>
            <label>
              Library Collection
              <Togglebutton />
            </label>
            <label>
              Invite Participants
              <Togglebutton />
            </label>
          </fieldset>
        </div>
      </SettingPageWrapper>
    </SpaceWrapper>
  );
};

export default StreamsSettings;
