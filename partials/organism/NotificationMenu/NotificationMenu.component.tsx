import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/atoms/IconButton/IconButton.component";
import { faBell } from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./NotificationMenu.module.scss";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faEllipsisV, faPlayCircle } from "@fortawesome/pro-regular-svg-icons";
import Notification from "./partials/Meetup";
import { INotification, useNotifications } from "context/Notifications.Context";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";

const NotificationMenu = ({
  iconButtonProps,
}: {
  iconButtonProps?: IconButtonProps;
}) => {
  const { notifications, newCount, newCountReset } = useNotifications();

  const [opened, setOpened] = useState(false);
  return (
    <Tippy
      content={<Drawer notifications={notifications} newCount={newCount} />}
      trigger="click"
      inlinePositioning
      maxWidth={450}
      interactive
      onHide={() => setOpened(false)}
    >
      <IconButton
        icon={faBell}
        variant="outline"
        className="mr-4"
        active={opened}
        onClick={() => {
          newCountReset();
          setOpened((prev) => !prev);
        }}
        {...iconButtonProps}
      />
    </Tippy>
  );
};

export default NotificationMenu;

const Drawer = ({
  notifications,
  newCount,
}: {
  notifications: INotification[];
  newCount: number;
}) => {
  const [filter, setFilter] = React.useState("all");

  return (
    <section className={styles.drawer}>
      <header className={styles.drawer__header}>
        <h2>
          <Icon icon={faBell} size={21} className="mr-2" />
          Notifications
          <span>{newCount} New</span>
        </h2>
        <div className={styles.drawer__action}>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="important">Important</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
          <Menu
            items={[
              { title: "Clear All" },
              { title: "Mark All Read" },
              { title: "Settings" },
            ]}
          >
            <IconButton icon={faEllipsisV} />
          </Menu>
        </div>
      </header>
      <h3 className={styles.notifications__title}>Today</h3>
      <ul className={styles.notifications__list}>
        {notifications.map((notification) => (
          <Notification
            key={notification?._id || Math.random()}
            icon={faPlayCircle}
            title={
              notification?.title ? notification.title : "New Notification"
            }
            message={
              notification?.message
                ? notification.message
                : "Please Check Bigtopa for more details"
            }
            time={parseISO(notification.timestamp)}
            // action={notification.action}
          />
        ))}
      </ul>
    </section>
  );
};

const Skeletons = () => {
  return [1, 2, 3, 4].map((num) => (
    <div key={num} className={styles.skeleton}>
      <Skeleton width={25} height={25} className={styles.skeleton__icon} />
      <div className={styles.skeleton__content}>
        <Skeleton height={25} width={"100%"} />
      </div>
    </div>
  ));
};
