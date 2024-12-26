import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faCircleExclamation,
  faEllipsisV,
  IconDefinition,
} from "@fortawesome/pro-regular-svg-icons";
import React from "react";
import styles from "../NotificationMenu.module.scss";

interface NotificationProps {
  alertType?: "warning" | "error" | "success";
  title?: string;
  subtitle?: string;
  message?: string | React.ReactNode;
  icon?: IconDefinition;
  user?: string;
  time?: Date;
  action?: React.ReactNode;
}
const Notification = (props: NotificationProps) => {
  const { icon, title, subtitle, message, user, time, action, alertType } =
    props;
  return (
    <li className={styles.notification}>
      <span
        className={`${styles.notification__icon} ${alertType ? styles[alertType] : ""}`}
      >
        <Icon icon={icon} size={14} />
      </span>
      <div className={styles.notification__content}>
        <header className={styles.notification__header}>
          <h4>{title}</h4>
          <Menu items={[{ title: "Remove" }]}>
            <Icon icon={faEllipsisV} />
          </Menu>
        </header>
        <p>{message}</p>
        <footer className={styles.notification__footer}>
          <small>1 hour ago</small>
          {action}
        </footer>
      </div>
    </li>
  );
};

export default Notification;
