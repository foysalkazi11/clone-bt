import React from "react";
import styles from "./StatusTracker.module.scss";

const StatusTracker = () => {
  return (
    <div className={styles["status-tracker"]}>
      <div className={styles["status-tracker__item"]}>
        <div
          className={`${styles["status-tracker__circle"]} ${styles["status-tracker__circle--completed"]}`}
        >
          Submitted
        </div>
        <div className={styles["status-tracker__date"]}>01.22.25</div>
      </div>

      <div className={styles["status-tracker__item"]}>
        <div
          className={`${styles["status-tracker__circle"]} ${styles["status-tracker__circle--current"]}`}
        >
          Approved
        </div>
        <div className={styles["status-tracker__date"]}>01.28.25</div>
      </div>

      <div className={styles["status-tracker__item"]}>
        <div className={styles["status-tracker__circle"]}>Published</div>
        <div className={styles["status-tracker__date"]}>01.28.25</div>
      </div>
    </div>
  );
};

export default StatusTracker;
