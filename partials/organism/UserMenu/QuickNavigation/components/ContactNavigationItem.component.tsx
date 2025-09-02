import React from "react";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import styles from "../QuickNavigation.module.scss";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface ContactNavigationItemProps {
  avatarSrc?: string;
  status: "online" | "offline";
  name: string;
  isInMeet?: boolean;
  meetIcon?: IconDefinition;
  meetIconColor?: string;
  onClick?: () => void;
  className?: string;
  showTooltip?: boolean;
  tooltipContent?: React.ReactNode;
}

const ContactNavigationItem: React.FC<ContactNavigationItemProps> = ({
  avatarSrc,
  status,
  name,
  isInMeet = false,
  meetIcon,
  meetIconColor = "var(--color-accepted)",
  onClick,
  className = "",
  showTooltip = false,
  tooltipContent,
}) => {
  const itemContent = (
    <div className={`${styles.contactItem} ${className}`} onClick={onClick}>
      <div className={styles.contactItem__avatar}>
        <Avatar status={status} src={avatarSrc} className="cursor-pointer" />
      </div>

      <span className={styles.contactItem__name}>{name}</span>

      {isInMeet && meetIcon && (
        <Icon
          icon={meetIcon}
          size={16}
          color={meetIconColor}
          className={styles.contactItem__meetIcon}
        />
      )}
    </div>
  );

  if (showTooltip && tooltipContent) {
    // You can wrap this with your tooltip component if needed
    return itemContent;
  }

  return itemContent;
};

export default ContactNavigationItem;
