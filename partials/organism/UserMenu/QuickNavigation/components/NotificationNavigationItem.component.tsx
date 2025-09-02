import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import styles from "../QuickNavigation.module.scss";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface NotificationNavigationItemProps {
  icon: IconDefinition;
  title: string;
  message: string;
  time: Date;
  isUnread?: boolean;
  onClick?: () => void;
  className?: string;
}

const NotificationNavigationItem: React.FC<NotificationNavigationItemProps> = ({
  icon,
  title,
  message,
  time,
  isUnread = false,
  onClick,
  className = "",
}) => {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60),
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;

    return date.toLocaleDateString();
  };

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
            {formatTime(time)}
          </span>
        </div>
        <p className={styles.notificationItem__message}>{message}</p>
      </div>

      {isUnread && <div className={styles.notificationItem__indicator} />}
    </div>
  );
};

export default NotificationNavigationItem;
