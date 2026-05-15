import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import styles from "../QuickNavigation.module.scss";

interface NavigationSectionProps {
  title: string;
  icon: IconDefinition;
  iconColor?: string;
  children: React.ReactNode;
  className?: string;
  showTitle?: boolean;
  action?: React.ReactNode;
}

const NavigationSection: React.FC<NavigationSectionProps> = ({
  title,
  icon,
  iconColor = "primary",
  children,
  className = "",
  showTitle = true,
  action,
}) => {
  return (
    <div className={`${styles.navigationSection} ${className}`}>
      {showTitle && (
        <h3 className={styles.navigationSection__title}>
          <span>
            {title} <Icon icon={icon} color={iconColor} />
          </span>
          {action && <span>{action}</span>}
        </h3>
      )}
      {children}
    </div>
  );
};

export default NavigationSection;
