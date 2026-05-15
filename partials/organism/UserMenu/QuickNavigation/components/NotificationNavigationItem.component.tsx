import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import styles from "../QuickNavigation.module.scss";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faCheck } from "@fortawesome/pro-solid-svg-icons";
import getDateAgo from "utils/date/getDateAgo";

interface NotificationNavigationItemProps {
  icon: IconDefinition;
  title: string;
  message: string;
  time: Date;
  isUnread?: boolean;
  onClick?: () => void;
  onMarkRead?: () => void;
  className?: string;
  action?: React.ReactNode;
}

const NotificationNavigationItem: React.FC<NotificationNavigationItemProps> = ({
  icon,
  title,
  message,
  time,
  isUnread = false,
  onClick,
  onMarkRead,
  className = "",
  action,
}) => {
  return (
    <div
      className={`${styles.notificationItem} ${className} ${isUnread ? styles.notificationItem_unread : ""}`}
      onClick={onClick}
    >
      <div className={styles.notificationItem__icon}>
        <Icon icon={icon} size={16} color="primary" />
      </div>

      <div className={styles.notificationItem__content}>
        <div className={styles.notificationItem__header}>
          <h4 className={styles.notificationItem__title}>{title}</h4>
          <span className={styles.notificationItem__time}>
            {getDateAgo(time)}
          </span>
        </div>
        <p className={styles.notificationItem__message}>{message}</p>
        {action && <div className={styles.notificationItem__action}>{action}</div>}
      </div>

      {isUnread && <div className={styles.notificationItem__indicator} />}

      {isUnread && onMarkRead && (
        <button
          className={styles.notificationItem__markRead}
          aria-label="Mark as read"
          onClick={(e) => {
            e.stopPropagation();
            onMarkRead();
          }}
        >
          <Icon icon={faCheck} size={10} color="inherit" />
        </button>
      )}
    </div>
  );
};

export default NotificationNavigationItem;
