import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import {
  faCircleExclamation,
  faEllipsisV,
} from "@fortawesome/pro-regular-svg-icons";
import React from "react";
import styles from "../NotificationMenu.module.scss";

const Alert = () => {
  return (
    <article className={styles.alert}>
      <span className={styles.alert__icon}>
        <Icon icon={faCircleExclamation} size={12} />
      </span>
      <div className={styles.alert__content}>
        <header className={styles.alert__header}>
          <h4>Security Alert</h4>
          <Menu
            items={[
              { title: "Clear All" },
              { title: "Mark All Read" },
              { title: "Settings" },
            ]}
          >
            <IconButton icon={faEllipsisV} />
          </Menu>
        </header>
        <p>New login detected from an unknown device</p>
        <small>1 hour ago</small>
      </div>
    </article>
  );
};

export default Alert;
