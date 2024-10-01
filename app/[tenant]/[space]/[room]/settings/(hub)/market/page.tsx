"use client";
import React from "react";
import SettingPageWrapper from "../../../SettingPageWrapper";
import { faMegaphone } from "@fortawesome/pro-light-svg-icons";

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
