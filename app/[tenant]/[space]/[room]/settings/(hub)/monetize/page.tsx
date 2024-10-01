"use client";
import React from "react";
import SettingPageWrapper from "../../../SettingPageWrapper";
import { faSackDollar } from "@fortawesome/pro-light-svg-icons";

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
