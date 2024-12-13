"use client";
import React from "react";
import { faSackDollar } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const page = () => {
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faSackDollar,
        middleText: "Monetize",
      }}
    >
      Monetize
    </SettingPageWrapper>
  );
};

export default page;
