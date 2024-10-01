"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";
import styles from "./page.module.scss";
import SettingPageWrapper from "../../../SettingPageWrapper";
import { faCameraWeb } from "@fortawesome/pro-light-svg-icons";

const MeetupSettings = () => {
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faCameraWeb,
        middleText: "Meetups",
      }}
    >
      Meetups
    </SettingPageWrapper>
  );
};

export default MeetupSettings;
