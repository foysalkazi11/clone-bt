import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBell } from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./NotificationMenu.module.scss";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faEllipsisV, faPlayCircle } from "@fortawesome/pro-regular-svg-icons";
import Notification from "./partials/Meetup";
import { INotification, useNotifications } from "context/Notifications.Context";

const NotificationMenu = () => {
  const { notifications, newCount, newCountReset } = useNotifications();

  const [opened, setOpened] = useState(false);
  return (
    <Tippy
      content={opened ? <Drawer notifications={notifications} /> : <></>}
      trigger="click"
      inlinePositioning
      maxWidth={450}
      interactive
      onShown={() => {
        newCountReset();
        setOpened(true);
      }}
      onHide={() => setOpened(false)}
    >
      <IconButton
        icon={faBell}
        variant="outline"
        className="mr-20"
        active={opened}
      />
    </Tippy>
  );
};

export default NotificationMenu;

const Drawer = ({ notifications }: { notifications: INotification[] }) => {
  return (
    <section className={styles.drawer}>
      <header className={styles.drawer__header}>
        <h2>
          <Icon icon={faBell} size={21} className="mr-10" />
          Notifications
          <span>12 New</span>
        </h2>
        <div className={styles.drawer__action}>
          <select onChange={() => {}}>
            <option value="all">All</option>
            <option selected value="important">
              Important
            </option>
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
            key={notification._id}
            icon={faPlayCircle}
            title={notification.title}
            message={notification.message}
            // action={notification.action}
          />
        ))}
        {/* <Notification
          alertType="error"
          icon={faCircleExclamation}
          title="Security Alert"
          message="New login detected from an unknown device"
        />
        <Notification
          icon={faPlayCircle}
          title="Morning Standup"
          message="Daily Blending101 Team Meeting.Blending Space, 7:00 AM"
          action={
            <Link href="#" className={styles.button}>
              Join Now
            </Link>
          }
        />
        <Notification
          icon={faBriefcase}
          title="Invitation to Join"
          message="Blending for weight loss support group virtual collaboration space."
          action={
            <div className={styles.options}>
              <button>Accept</button>
              <button>Decline</button>
            </div>
          }
        />
        <Notification
          icon={faDoorOpen}
          title="Request Declined"
          message="Request to join elite blending academy room has been declined."
        />
        <Notification
          icon={faDoorOpen}
          title="Quarter 1 Planning Meeting"
          message="First quarter planning and budget for project reconciliation."
          action={
            <div className={styles.options}>
              <button>Yes</button>
              <button>Maybe</button>
              <button>No</button>
            </div>
          }
        /> */}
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
