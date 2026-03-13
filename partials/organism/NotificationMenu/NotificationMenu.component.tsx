import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import {
  faBell,
  faPlayCircle,
  faVideo,
} from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./NotificationMenu.module.scss";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { faEllipsisV } from "@fortawesome/pro-regular-svg-icons";
import Notification from "./partials/Meetup";
import { getNotificationActionUrl } from "context/Notification";
import { INotification, useNotifications } from "context/Notifications.Context";
import { useTenant } from "context/Tenant.context";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useParams, useRouter } from "next/navigation";

// Import reusable navigation components
import {
  NavigationContainer,
  NavigationHeader,
  NavigationSection,
  NavigationList,
  NotificationNavigationItem,
} from "../UserMenu/QuickNavigation/components";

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
          <NotificationContent
            notifications={notifications}
            newCount={newCount}
            isMobileView={true}
            hideModal={() => setShowNotifications(false)}
          />
        </Modal>
        <span className={styles.bellWrapper}>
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
          {newCount > 0 && (
            <span className={styles.bellBadge} aria-label={`${newCount} new notifications`}>
              {newCount > 99 ? "99+" : newCount}
            </span>
          )}
        </span>
      </>
    );
  }

  return (
    <Tippy
      content={
        <NotificationContent
          notifications={notifications}
          newCount={newCount}
        />
      }
      trigger="click"
      inlinePositioning
      maxWidth={450}
      interactive
      onHide={() => setOpened(false)}
    >
      <span className={styles.bellWrapper}>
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
        {newCount > 0 && (
          <span className={styles.bellBadge} aria-label={`${newCount} new notifications`}>
            {newCount > 99 ? "99+" : newCount}
          </span>
        )}
      </span>
    </Tippy>
  );
};

export default NotificationMenu;

function getNotificationIcon(notification: INotification) {
  if (
    notification.type === "Meeting" &&
    notification.subtype === "Reminder"
  ) {
    return faVideo;
  }
  return faPlayCircle;
}

const NotificationContent = ({
  notifications,
  newCount,
  isMobileView = false,
  hideModal = () => {},
}: {
  notifications: INotification[];
  newCount: number;
  isMobileView?: boolean;
  hideModal?: () => void;
}) => {
  const [filter, setFilter] = React.useState("all");
  const params = useParams();
  const router = useRouter();
  const tenantId = useTenant()?.id ?? "";

  const filteredNotifications = React.useMemo(() => {
    switch (filter) {
      case "important":
        return notifications.filter((n) => n.priority?.toLowerCase() === "high");
      case "unread":
        return notifications.filter((n) => !n.read_status);
      case "read":
        return notifications.filter((n) => n.read_status);
      default:
        return notifications;
    }
  }, [notifications, filter]);

  return (
    <NavigationContainer minWidth="20rem" maxHeight="70vh">
      <NavigationHeader
        title={`Notifications ${newCount > 0 ? `(${newCount} New)` : ""}`}
        icon={faBell}
        showCloseButton={isMobileView}
        onClose={hideModal}
      />

      {/* Filter Controls for Mobile */}
      {isMobileView && (
        <div className={styles.mobileFilters}>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={styles.filterSelect}
          >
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
      )}

      {/* Notifications Section */}
      <NavigationSection title="Today" icon={faBell}>
        <NavigationList>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification, index) => {
              let time: Date;
              try {
                time = notification?.timestamp
                  ? parseISO(notification.timestamp)
                  : new Date();
              } catch {
                time = new Date();
              }
              const key =
                notification?._id ??
                `notif-${notification?.timestamp ?? ""}-${index}`;
              const actionUrl = getNotificationActionUrl(
                notification,
                {
                  tenant: params?.tenant as string | undefined,
                  space: params?.space as string | undefined,
                  room: params?.room as string | undefined,
                },
                tenantId
              );
              return (
                <li key={key}>
                  <NotificationNavigationItem
                    icon={getNotificationIcon(notification)}
                    title={notification?.title || "New Notification"}
                    message={
                      notification?.message ||
                      "Please Check Bigtopa for more details"
                    }
                    time={time}
                    isUnread={notification?.read_status !== true}
                    onClick={() => {
                      if (actionUrl) {
                        router.push(actionUrl);
                        hideModal();
                      }
                    }}
                  />
                </li>
              );
            })
          ) : (
            <li className={styles.emptyState}>
              <p>No notifications to display</p>
            </li>
          )}
        </NavigationList>
      </NavigationSection>
    </NavigationContainer>
  );
};

// Skeleton Components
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
