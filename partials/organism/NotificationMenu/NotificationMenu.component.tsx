import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import {
  faBell,
  faDownload,
  faPlayCircle,
  faVideo,
} from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./NotificationMenu.module.scss";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { faEllipsisV } from "@fortawesome/pro-regular-svg-icons";
import { getNotificationActionUrl } from "context/Notification";
import { INotification, useNotifications } from "context/Notifications.Context";
import { useTenant } from "context/Tenant.context";
import { parseISO } from "date-fns";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useParams, useRouter } from "next/navigation";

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
  const {
    notifications,
    newCount,
    newCountReset,
    refetchBell,
    loadMore,
    hasMore,
    loadingMore,
    markBellAsRead,
    markAllBellAsRead,
  } = useNotifications();

  const [opened, setOpened] = useState(false);
  const isMd = useMediaQuery("md");
  const [showNotifications, setShowNotifications] = useState(false);

  const onBellOpen = () => {
    newCountReset();
    void refetchBell();
  };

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
            loadMore={loadMore}
            hasMore={hasMore}
            loadingMore={loadingMore}
            markBellAsRead={markBellAsRead}
            markAllBellAsRead={markAllBellAsRead}
          />
        </Modal>
        <span className={styles.bellWrapper}>
          <IconButton
            icon={faBell}
            variant="outline"
            className="mr-4"
            active={opened}
            onClick={() => {
              onBellOpen();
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
          loadMore={loadMore}
          hasMore={hasMore}
          loadingMore={loadingMore}
          markBellAsRead={markBellAsRead}
          markAllBellAsRead={markAllBellAsRead}
        />
      }
      trigger="click"
      inlinePositioning
      maxWidth={450}
      interactive
      onShow={onBellOpen}
      onHide={() => setOpened(false)}
    >
      <span className={styles.bellWrapper}>
        <IconButton
          icon={faBell}
          variant="outline"
          className="mr-4"
          active={opened}
          onClick={() => {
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
  if (notification.tag?.startsWith("recording-ready-")) return faDownload;
  if (notification.type === "Meeting" && notification.subtype === "Reminder") return faVideo;
  return faPlayCircle;
}

const NotificationContent = ({
  notifications,
  newCount,
  isMobileView = false,
  hideModal = () => {},
  loadMore,
  hasMore,
  loadingMore,
  markBellAsRead,
  markAllBellAsRead,
}: {
  notifications: INotification[];
  newCount: number;
  isMobileView?: boolean;
  hideModal?: () => void;
  loadMore: () => Promise<void>;
  hasMore: boolean;
  loadingMore: boolean;
  markBellAsRead: (notificationId: string) => Promise<void>;
  markAllBellAsRead: () => Promise<void>;
}) => {
  const [filter, setFilter] = React.useState("all");
  const params = useParams();
  const router = useRouter();
  const tenantId = useTenant()?.id ?? "";

  const onLoadMoreSection = React.useCallback(() => {
    if (!hasMore || loadingMore) return;
    void loadMore();
  }, [hasMore, loadingMore, loadMore]);

  const loadMoreSentinelRef = useIntersectionObserver(onLoadMoreSection);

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

  const menuItems = React.useMemo(
    () => [
      { title: "Clear All" },
      {
        title: "Mark All Read",
        handler: () => {
          void markAllBellAsRead();
        },
      },
      { title: "Settings" },
    ],
    [markAllBellAsRead],
  );

  return (
    <NavigationContainer minWidth="20rem" maxHeight="70vh">
      <NavigationHeader
        title={`Notifications ${newCount > 0 ? `(${newCount} New)` : ""}`}
        icon={faBell}
        showCloseButton={isMobileView}
        onClose={hideModal}
      />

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
        </div>
      )}

      <NavigationSection
        title="Today"
        icon={faBell}
        action={
          <Menu items={menuItems}>
            <IconButton icon={faEllipsisV} />
          </Menu>
        }
      >
        <NavigationList>
          {filteredNotifications.length > 0 ? (
            <>
              {filteredNotifications.map((notification, index) => {
                let time: Date;
                const timestamp =
                  notification?.timestamp || notification?.createdAt || "";
                try {
                  time = timestamp ? parseISO(timestamp) : new Date();
                } catch {
                  time = new Date();
                }
                const key = notification?._id ?? `notif-${timestamp}-${index}`;
                const actionUrl = getNotificationActionUrl(
                  notification,
                  {
                    tenant: params?.tenant as string | undefined,
                    space: params?.space as string | undefined,
                    room: params?.room as string | undefined,
                  },
                  tenantId,
                );
                const id = notification._id;
                const tag = notification.tag ?? "";
                const isMeetingReminder = tag.startsWith("meeting-reminder-");
                const isRecordingReady = tag.startsWith("recording-ready-");

                const action = isMeetingReminder && actionUrl && notification.isJoinable === true ? (
                  <a
                    href={actionUrl}
                    className={styles.actionLink}
                    onClick={(e) => {
                      e.stopPropagation();
                      void markBellAsRead(id ?? "");
                      router.push(actionUrl);
                      hideModal();
                    }}
                  >
                    Join now
                  </a>
                ) : isRecordingReady && notification.link ? (
                  <a
                    href={notification.link}
                    download
                    target="_blank"
                    rel="noreferrer"
                    className={styles.actionLink}
                    onClick={(e) => {
                      e.stopPropagation();
                      void markBellAsRead(id ?? "");
                    }}
                  >
                    Download recording
                  </a>
                ) : undefined;

                const isUnread = notification?.read_status !== true;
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
                      isUnread={isUnread}
                      action={action}
                      onMarkRead={
                        isUnread && id
                          ? () => { void markBellAsRead(id); }
                          : undefined
                      }
                      onClick={() => {
                        void (async () => {
                          if (id) await markBellAsRead(id);
                          if (actionUrl) {
                            router.push(actionUrl);
                            hideModal();
                          }
                        })();
                      }}
                    />
                  </li>
                );
              })}
              {hasMore && (
                <li className={styles.loadMoreSentinel} aria-hidden>
                  <div ref={loadMoreSentinelRef}>
                    {loadingMore ? (
                      <span className={styles.loadMoreLabel}>Loading…</span>
                    ) : null}
                  </div>
                </li>
              )}
            </>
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
