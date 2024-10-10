"use client";
import React from "react";
import { DriveProvider } from "./context/Drive.context";

const DriveTemplate = ({ children }: React.PropsWithChildren) => {
  return <DriveProvider>{children}</DriveProvider>;
};

export default DriveTemplate;
