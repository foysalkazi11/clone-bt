import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import styles from "../QuickNavigation.module.scss";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";

interface NavigationHeaderProps {
  title: string;
  icon: IconDefinition;
  iconColor?: string;
  showCloseButton?: boolean;
  onClose?: () => void;
  className?: string;
}

const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  title,
  icon,
  iconColor = "primary",
  showCloseButton = false,
  onClose,
  className = "",
}) => {
  return (
    <header className={`${styles.navigationHeader} ${className}`}>
      <div className={styles.navigationHeader__content}>
        <Icon icon={icon} size={21} color={iconColor} />
        <h2 className={styles.navigationHeader__title}>{title}</h2>
      </div>
      {showCloseButton && onClose && (
        <IconButton
          size={24}
          iconSize={16}
          variant="gray"
          iconColor="gray"
          icon={faTimes}
          onClick={onClose}
          className={styles.navigationHeader__closeButton}
        />
      )}
    </header>
  );
};

export default NavigationHeader;
