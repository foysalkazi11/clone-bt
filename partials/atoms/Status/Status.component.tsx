import React from "react";
import styles from "./Status.module.scss";

interface StatusProps {
  online: boolean;
  size?: "small" | "regular";
  className?: string;
}
const Status = ({ online, size, className }: StatusProps) => {
  let sizeClass = "";
  if (size === "small") {
    sizeClass = styles.small;
  }
  return (
    <span
      className={`${styles.status} ${sizeClass} ${className ?? ""} ${online ? styles.online : styles.offline}`}
    />
  );
};

export default Status;
