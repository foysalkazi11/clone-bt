"use client";
import React from "react";
import { DriveProvider } from "./google-drive/context/Drive.context";

const DriveTemplate = ({ children }: React.PropsWithChildren) => {
  return <DriveProvider>{children}</DriveProvider>;
};

export default DriveTemplate;
