import React from "react";

import styles from "./Responsive.module.scss";

type ResponsiveComponentProps = React.ComponentPropsWithoutRef<"div"> & {
  children: React.ReactNode;
};

const HideOnDesktop = ({ children, ...rest }: ResponsiveComponentProps) => {
  return (
    <div className={styles.hideOnDesktop} {...rest}>
      {children}
    </div>
  );
};

const HideOnMobile = ({ children, ...rest }: ResponsiveComponentProps) => {
  return (
    <div className={styles.hideOnMobile} {...rest}>
      {children}
    </div>
  );
};

export { HideOnDesktop, HideOnMobile };
