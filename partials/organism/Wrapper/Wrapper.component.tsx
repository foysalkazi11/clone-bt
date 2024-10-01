"use client";
import React, { ReactNode } from "react";

interface SpaceWrapperProps {
  children: ReactNode | ReactNode[];
}

const SpaceWrapper = (props: SpaceWrapperProps) => {
  return <>{props.children}</>;
};

export default SpaceWrapper;
