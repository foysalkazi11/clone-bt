"use client";
import React, { CSSProperties, ReactNode } from "react";
import styles from "./Wrapper.module.scss";
import { useSpaceDispatch } from "context/Space.context";
import useSwipe from "library/swipeable";

interface SpaceWrapperProps {
  children: ReactNode | ReactNode[];
}
const SpaceWrapper = (props: SpaceWrapperProps) => {
  return <>{props.children}</>;
};

export default SpaceWrapper;
