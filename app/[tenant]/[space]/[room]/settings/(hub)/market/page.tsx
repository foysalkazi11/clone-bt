"use client";
import React from "react";
import { faMegaphone } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const page = () => {
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faMegaphone,
        middleText: "Market",
      }}
    >
      Market
    </SettingPageWrapper>
  );
};

export default page;
