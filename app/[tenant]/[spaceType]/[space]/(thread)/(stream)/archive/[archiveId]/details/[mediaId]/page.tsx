"use client";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React from "react";

const ContentDetails = () => {
  return (
    <div>
      <Actionbar title="Details Info">
        <Options />
      </Actionbar>
    </div>
  );
};

export default ContentDetails;
