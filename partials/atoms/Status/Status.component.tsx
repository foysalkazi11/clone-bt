import React from "react";
import styles from "./Status.module.scss";

interface StatusProps {
  online: boolean;
  className?: string;
}
const Status = ({ online, className }: StatusProps) => (
  <span className={`${styles.status} ${className ?? ""} ${online ? styles.online : styles.offline}`} />
);

export default Status;
