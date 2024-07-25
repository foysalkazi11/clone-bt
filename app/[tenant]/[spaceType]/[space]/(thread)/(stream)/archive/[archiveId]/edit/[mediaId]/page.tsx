"use client";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React from "react";

const ContentEdit = () => {
  return (
    <div>
      <Actionbar title="Edit Info">
        <Options />
      </Actionbar>
    </div>
  );
};

export default ContentEdit;
