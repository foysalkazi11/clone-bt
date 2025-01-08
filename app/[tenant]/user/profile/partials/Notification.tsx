import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";
import { FlowEnum } from "@type/graphql";
import React from "react";

import styles from "../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faMusic, faPaperPlane } from "@fortawesome/pro-regular-svg-icons";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";

interface NotificationProps {
  tabValue: string;
}
const NotificationTab = (props: NotificationProps) => {
  const { tabValue } = props;
  return (
    <TabContent id="Notification" value={tabValue} className="mt-50">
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
      <h3 className={styles.notification__title}>
        <Icon icon={faMusic} size={20} /> Sound Settings
      </h3>
      <section>
        <ul>
          <li>
            <div>
              <h6>Direct Messages</h6>
              <Togglebutton />
            </div>
            <Dropdown placeholder="Select Sound" options={[]} />
          </li>
        </ul>
      </section>
    </TabContent>
  );
};

export default NotificationTab;

const FLOW_OPTIONS: Option[] = [
  { value: FlowEnum.AllThreads, id: "All threads" },
  { value: FlowEnum.MyThreads, id: "My threads" },
  { value: FlowEnum.RepliedTo, id: "Replied To" },
  { value: FlowEnum.MentionMe, id: "@Me" },
  { value: FlowEnum.None, id: "None" },
];
