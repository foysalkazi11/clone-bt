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

interface AdminWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode | ReactNode[];
  padding?: CSSProperties["padding"];
}
export const AdminWrapper = (props: AdminWrapperProps) => {
  const { children, padding, ...divProps } = props;

  const dispatch = useSpaceDispatch();

  const centerPanel = useSwipe({
    onSwipedRight: () => {
      dispatch({ type: "TOGGLE_PANEL", payload: "left" });
    },
  });

  return (
    <div style={{ width: "100%" }}>
      <div
        className={styles.wrapper}
        style={{ padding }}
        {...divProps}
        {...centerPanel}
      >
        {children}
      </div>
    </div>
  );
};
