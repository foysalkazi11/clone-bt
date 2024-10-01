"use client";
import React from "react";
import SettingPageWrapper from "../../../SettingPageWrapper";
import { faChartColumn } from "@fortawesome/pro-light-svg-icons";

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
