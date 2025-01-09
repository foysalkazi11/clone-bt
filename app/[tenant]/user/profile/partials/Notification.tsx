import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";
import { FlowEnum } from "@type/graphql";
import React, { useState } from "react";

import styles from "../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faClock,
  faMusic,
  faPaperPlane,
  faSpeaker,
  faVolume,
} from "@fortawesome/pro-regular-svg-icons";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import {
  faComputerSpeaker,
  faSpeakers,
} from "@fortawesome/pro-light-svg-icons";
import Timepicker from "@atomic/atoms/Forms/datepicker/Timepicker.component";

interface NotificationProps {
  tabValue: string;
}
const NotificationTab = (props: NotificationProps) => {
  const { tabValue } = props;
  const [currentValue, setCurrentValue] = useState(0);
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  return (
    <TabContent id="Notification" value={tabValue} className="mt-50">
      <section>
        <h3 className={styles.notification__title}>
          <Icon icon={faPaperPlane} size={20} /> Post Settings
        </h3>
        <table className={styles.notification}>
          <thead>
            <th>Spaces</th>
            <th>Feed Flow</th>
            <th>Push</th>
            <th>Email</th>
          </thead>
          <tbody>
            <tr>
              <td>Streams</td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
            </tr>
            <tr>
              <td>Comments</td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
            </tr>
            <tr>
              <td>Meetups</td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
              <td>
                <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <section className="mt-50">
        <h3 className={styles.notification__title}>
          <Icon icon={faMusic} size={20} /> Sound Settings
        </h3>
        <ul className={styles.volumes}>
          <li className={styles.volumes__item}>
            <div className={styles.volumes__sound}>
              <header>
                <h6>
                  <Icon icon={faVolume} size={16} className="mr-10" />
                  Direct Messages
                </h6>
                <Togglebutton size={36} />
              </header>
              <input
                type="range"
                min={0}
                className={styles.volumes__amount}
                max={100}
                step="1"
                value={currentValue}
                onChange={(e) => {
                  // if (!audioRef.current) return;
                  setCurrentValue(e.target.valueAsNumber);
                  // audioRef.current.currentTime = e.target.valueAsNumber;
                }}
              />
            </div>
            <div>
              <Dropdown name="streams-flow" options={FLOW_OPTIONS} />
            </div>
          </li>
          <li className={styles.volumes__item}>
            <div className={styles.volumes__sound}>
              <header>
                <h6>
                  <Icon icon={faVolume} size={16} className="mr-10" />
                  Direct Meets
                </h6>
                <Togglebutton size={36} />
              </header>
              <input
                type="range"
                min={0}
                className={styles.volumes__amount}
                max={100}
                step="1"
                value={currentValue}
                onChange={(e) => {
                  // if (!audioRef.current) return;
                  setCurrentValue(e.target.valueAsNumber);
                  // audioRef.current.currentTime = e.target.valueAsNumber;
                }}
              />
            </div>
            <div>
              <Dropdown name="streams-flow" options={RINGTONES} />
            </div>
          </li>
          <li className={styles.volumes__item}>
            <div className={styles.volumes__sound}>
              <header>
                <h6>
                  <Icon icon={faVolume} size={16} className="mr-10" />
                  MeetNow
                </h6>
                <Togglebutton size={36} />
              </header>
              <input
                type="range"
                min={0}
                className={styles.volumes__amount}
                max={100}
                step="1"
                value={currentValue}
                onChange={(e) => {
                  // if (!audioRef.current) return;
                  setCurrentValue(e.target.valueAsNumber);
                  // audioRef.current.currentTime = e.target.valueAsNumber;
                }}
              />
            </div>
            <div>
              <Dropdown name="streams-flow" options={RINGTONES} />
            </div>
          </li>
          <li className={styles.volumes__item}>
            <div className={styles.volumes__sound}>
              <header>
                <h6>
                  <Icon icon={faVolume} size={16} className="mr-10" />
                  Meetings
                </h6>
                <Togglebutton size={36} />
              </header>
              <input
                type="range"
                min={0}
                className={styles.volumes__amount}
                max={100}
                step="1"
                value={currentValue}
                onChange={(e) => {
                  // if (!audioRef.current) return;
                  setCurrentValue(e.target.valueAsNumber);
                  // audioRef.current.currentTime = e.target.valueAsNumber;
                }}
              />
            </div>
            <div>
              <Dropdown name="streams-flow" options={RINGTONES} />
            </div>
          </li>
          <li
            className={[styles.volumes__item, styles.notification__quiet].join(
              " ",
            )}
          >
            <div className={styles.volumes__sound}>
              <header>
                <h6>
                  <Icon icon={faClock} size={16} className="mr-10" />
                  Quiet Hours
                </h6>
                <Togglebutton size={36} />
              </header>
              <div className={styles.notification__time}>
                <Timepicker
                  id="start-time"
                  label="Start Time"
                  selectedTime={startTime}
                  onChange={setStartTime}
                />
                <Timepicker
                  id="start-time"
                  label="End Time"
                  selectedTime={startTime}
                  onChange={setStartTime}
                />
              </div>
            </div>
            <div style={{ width: 129 }}></div>
          </li>
        </ul>
      </section>
    </TabContent>
  );
};

export default NotificationTab;

const RINGTONES = [
  { id: "Ringtone 1", value: "Ringtone 1" },
  { id: "Ringtone 2", value: "Ringtone 2" },
  { id: "Ringtone 3", value: "Ringtone 3" },
];
const FLOW_OPTIONS: Option[] = [
  { value: FlowEnum.AllThreads, id: "All threads" },
  { value: FlowEnum.MyThreads, id: "My threads" },
  { value: FlowEnum.RepliedTo, id: "Replied To" },
  { value: FlowEnum.MentionMe, id: "@Me" },
  { value: FlowEnum.None, id: "None" },
];
