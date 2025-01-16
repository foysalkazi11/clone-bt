import React from "react";
import styles from "./ScheduleMeetingSettings.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import {
  SCHEDULE_MEETING_SETTINGS_MEETINGS_ACCESS,
  SCHEDULE_MEETING_SETTINGS_WAITING_ROOM_PARTICIPANT,
} from "data/spaces";
import { useFormContext } from "react-hook-form";

const ScheduleMeetingSettings = () => {
  const methods = useFormContext();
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
        <Checkbox
          label="Enable waiting room"
          name="waitingRoomEnable"
          value={"waitingRoomEnable"}
        />
        <RadioButton
          selected={methods.watch("waitingRoomParticipantType")}
          options={SCHEDULE_MEETING_SETTINGS_WAITING_ROOM_PARTICIPANT}
          name="waitingRoomParticipantType"
        />
      </div>
      <div className={styles.scheduleMeetingSettingsContainer__singleSetting}>
        <h4
          className={
            styles.scheduleMeetingSettingsContainer__singleSetting__title
          }
        >
          Meetings Access
        </h4>

        <RadioButton
          selected={methods.watch("meetingAccessLabel")}
          options={SCHEDULE_MEETING_SETTINGS_MEETINGS_ACCESS}
          name="meetingAccessLabel"
        />
        <Checkbox
          label="Wait for host to start the meetings"
          name="waitForHost"
          value={"waitForHost"}
        />
      </div>
    </div>
  );
};

export default ScheduleMeetingSettings;
