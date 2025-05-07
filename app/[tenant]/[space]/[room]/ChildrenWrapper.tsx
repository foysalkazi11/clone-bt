import React from "react";
import StreamLayout from "./wrapper";
import styles from "./layout.module.scss";

type ChildrenWrapperProps = {
  left: React.ReactNode;
  center: React.ReactNode;
  right: React.ReactNode;
};
const ChildrenWrapper = ({ left, center, right }: ChildrenWrapperProps) => {
  return (
    <div className={`${styles.container}`}>
      {left}
      {center}
      <StreamLayout>{right}</StreamLayout>
    </div>
  );
};

export default ChildrenWrapper;
