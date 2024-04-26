import React from "react";

import styles from "./Responsive.module.scss";

type ResponsiveComponentProps = {
  children: React.ReactNode;
};

const HideOnDesktop = ({ children }: ResponsiveComponentProps) => {
  return <div className={styles.hideOnDesktop}>{children}</div>;
};

const HideOnMobile = ({ children }: ResponsiveComponentProps) => {
  return <div className={styles.hideOnMobile}>{children}</div>;
};

export { HideOnDesktop, HideOnMobile };
