import React from "react";
import styles from "../QuickNavigation.module.scss";

interface NavigationListProps {
  children: React.ReactNode;
  className?: string;
  spacing?: "tight" | "normal" | "loose";
}

const NavigationList: React.FC<NavigationListProps> = ({
  children,
  className = "",
  spacing = "normal",
}) => {
  const spacingClass = {
    tight: styles.navigationList_tight,
    normal: styles.navigationList_normal,
    loose: styles.navigationList_loose,
  }[spacing];

  return (
    <ul className={`${styles.navigationList} ${spacingClass} ${className}`}>
      {children}
    </ul>
  );
};

export default NavigationList;
