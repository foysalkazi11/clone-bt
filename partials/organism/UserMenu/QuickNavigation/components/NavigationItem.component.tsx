import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import Link from "next/link";
import styles from "../QuickNavigation.module.scss";

interface NavigationItemProps {
  icon: IconDefinition;
  iconColor?: string;
  iconSize?: number;
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  rightContent?: React.ReactNode;
}

const NavigationItem: React.FC<NavigationItemProps> = ({
  icon,
  iconColor = "primary",
  iconSize = 20,
  children,
  href,
  onClick,
  className = "",
  disabled = false,
  loading = false,
  rightContent,
}) => {
  const itemContent = (
    <div className={`${styles.navigationItem} ${className}`}>
      <div className={styles.navigationItem__content}>
        <Icon
          icon={icon}
          size={iconSize}
          color={iconColor}
          className={styles.navigationItem__icon}
        />
        <span className={styles.navigationItem__text}>{children}</span>
      </div>
      {rightContent && (
        <div className={styles.navigationItem__right}>{rightContent}</div>
      )}
    </div>
  );

  if (href && !disabled) {
    return <Link href={href}>{itemContent}</Link>;
  }

  return (
    <div
      className={`${styles.navigationItem__wrapper} ${
        disabled ? styles.navigationItem__wrapper_disabled : ""
      }`}
      onClick={disabled || loading ? undefined : onClick}
    >
      {itemContent}
    </div>
  );
};

export default NavigationItem;
