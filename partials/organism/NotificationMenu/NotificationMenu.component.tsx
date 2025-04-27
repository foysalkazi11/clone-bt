import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import { faBell } from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./NotificationMenu.module.scss";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { faEllipsisV, faPlayCircle } from "@fortawesome/pro-regular-svg-icons";
import Notification from "./partials/Meetup";
import { INotification, useNotifications } from "context/Notifications.Context";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";

const NotificationMenu = ({
  iconButtonProps,
}: {
  iconButtonProps?: IconButtonProps;
}) => {
  const { notifications, newCount, newCountReset } = useNotifications();

  const [opened, setOpened] = useState(false);
  const isMd = useMediaQuery("md");
  const [showNotifications, setShowNotifications] = useState(false);
  if (isMd) {
    return (
      <>
        <Modal
          width="37.5000rem"
          close={false}
          show={showNotifications}
          hideModal={() => setShowNotifications(false)}
        >
          <Drawer
            notifications={notifications}
            newCount={newCount}
            containerStyle={{ boxShadow: "none" }}
            isMobileView={true}
            hideModal={() => setShowNotifications(false)}
          />
        </Modal>
        <IconButton
          icon={faBell}
          variant="outline"
          className="mr-4"
          active={opened}
          onClick={() => {
            newCountReset();
            setShowNotifications(true);
          }}
          {...iconButtonProps}
        />
      </>
    );
  }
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
  containerStyle = {},
  isMobileView = false,
  hideModal = () => {},
}: {
  notifications: INotification[];
  newCount: number;
  containerStyle?: React.CSSProperties;
  isMobileView?: boolean;
  hideModal?: () => void;
}) => {
  const [filter, setFilter] = React.useState("all");

  return (
    <section className={styles.drawer} style={containerStyle}>
      {isMobileView ? (
        <div className={`${styles.drawer__headerMobile} flex flex-col `}>
          <div className="flex items-center justify-between py-4">
            <h2>
              <Icon icon={faBell} size={21} className="mr-2" />
              Notifications
              <span>{newCount} New</span>
            </h2>
            <IconButton
              size={24}
              iconSize={16}
              variant="gray"
              iconColor="gray"
              icon={faTimes}
              onClick={hideModal}
            />
          </div>
          <div className={styles.drawer__actionMobile}>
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
        </div>
      ) : (
        <header className={styles.drawer__header}>
          <h2>
            <Icon icon={faBell} size={21} className="mr-2" />
            Notifications
            <span>{newCount} New</span>
          </h2>
        </header>
      )}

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
