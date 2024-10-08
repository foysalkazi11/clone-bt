"use client";
import React from "react";
import { faChartColumn } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const page = () => {
  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faChartColumn,
        middleText: "Dashboard",
      }}
    >
      Dashboard
    </SettingPageWrapper>
  );
};

export default page;
