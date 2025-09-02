import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRecordVinyl,
  faXmark,
  IconDefinition,
} from "@fortawesome/pro-regular-svg-icons";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "../QuickNavigation.module.scss";

interface MeetupNavigationItemProps {
  icon: IconDefinition;
  title: string;
  isPaused: boolean;
  isActive: boolean;
  loading: boolean;
  onJoin: () => void;
  onLeave: () => void;
  className?: string;
}

const MeetupNavigationItem: React.FC<MeetupNavigationItemProps> = ({
  icon,
  title,
  isPaused,
  isActive,
  loading,
  onJoin,
  onLeave,
  className = "",
}) => {
  const handleLeave = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLeave();
  };

  return (
    <div
      className={`${styles.meetupItem} ${className} ${
        loading ? styles.meetupItem_loading : ""
      }`}
      onClick={loading ? undefined : onJoin}
    >
      <div className={styles.meetupItem__content}>
        <Icon
          icon={icon}
          size={16}
          color="primary"
          className={styles.meetupItem__icon}
        />
        <span className={styles.meetupItem__title}>{title}</span>
      </div>

      <div className={styles.meetupItem__actions}>
        {loading ? (
          <Spinner size={16} variant="primary" />
        ) : (
          <>
            <FontAwesomeIcon
              icon={faRecordVinyl}
              className={styles.meetupItem__status}
              style={{
                color: isPaused
                  ? "var(--color-pending)"
                  : "var(--color-accepted)",
              }}
            />
            <FontAwesomeIcon
              icon={faXmark}
              className={styles.meetupItem__leave}
              style={{ color: "var(--color-default)" }}
              onClick={handleLeave}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default MeetupNavigationItem;
