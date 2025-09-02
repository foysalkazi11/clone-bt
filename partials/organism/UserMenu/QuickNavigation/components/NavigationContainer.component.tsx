import React from "react";
import styles from "../QuickNavigation.module.scss";

interface NavigationContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxHeight?: string;
  minWidth?: string;
}

const NavigationContainer: React.FC<NavigationContainerProps> = ({
  children,
  className = "",
  style = {},
  maxHeight = "80vh",
  minWidth = "18.75rem",
}) => {
  return (
    <section
      className={`${styles.navigationContainer} ${className}`}
      style={{
        maxHeight,
        minWidth,
        ...style,
      }}
    >
      {children}
    </section>
  );
};

export default NavigationContainer;
