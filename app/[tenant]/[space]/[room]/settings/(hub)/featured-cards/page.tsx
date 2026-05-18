"use client";
import React from "react";
import { faStar } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import FeaturedCardsAdmin from "partials/pages/hub/settings/FeaturedCardsAdmin";

const FeaturedCardsPage = (): React.ReactElement => (
  <SettingPageWrapper headerProps={{ middleIcon: faStar, middleText: "Featured Cards" }}>
    <FeaturedCardsAdmin />
  </SettingPageWrapper>
);

export default FeaturedCardsPage;
