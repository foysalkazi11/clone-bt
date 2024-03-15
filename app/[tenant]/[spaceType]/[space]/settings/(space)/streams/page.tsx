"use client";

import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";

import styles from "./page.module.scss";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";

const StreamsSettings = () => {
  return (
    <SpaceWrapper>
      <div>
        <Actionbar title="Participant" />
        <div className={styles.participant}>
          <h5 className={styles.participant__title}>Space Features</h5>
          <fieldset className={styles.participant__detail}>
            <label>
              Chat History
              <Togglebutton />
            </label>
            <label>
              Direct Message
              <Togglebutton />
            </label>
            <label>
              Meet Call
              <Togglebutton />
            </label>
            <label>
              Location
              <Togglebutton />
            </label>
          </fieldset>
        </div>
      </div>
    </SpaceWrapper>
  );
};

export default StreamsSettings;
