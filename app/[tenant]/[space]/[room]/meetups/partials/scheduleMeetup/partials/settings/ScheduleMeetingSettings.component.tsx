import React from "react";
import styles from "./ScheduleMeetingSettings.module.scss";

const ScheduleMeetingSettings = () => {
  return (
    <div className={styles.scheduleMeetingSettingsContainer}>
      <div className={styles.scheduleMeetingSettingsContainer__singleSetting}>
        <h4
          className={
            styles.scheduleMeetingSettingsContainer__singleSetting__title
          }
        >
          Waiting Room
        </h4>
      </div>
    </div>
  );
};

export default ScheduleMeetingSettings;
