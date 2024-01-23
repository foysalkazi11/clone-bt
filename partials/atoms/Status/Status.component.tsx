import React from "react";
import styles from "./Status.module.scss";

const Status = ({ online }: { online: boolean }) => (
  <span className={`${styles.status} ${online ? styles.online : styles.offline}`} />
);

export default Status;
