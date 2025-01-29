import Link from "next/link";
import React from "react";

import styles from "./layout.module.scss";

const TenantHubAuthLayout = ({ children }: React.PropsWithChildren) => {
  return (
    <main className={styles.wrapper}>
      <section className={styles.wrapper__content}>
        <header>
          <img
            src="/logo.png"
            alt="Bigtopa Logo"
            className={styles.wrapper__logo}
          />
        </header>
        {children}
        <footer className={styles.wrapper__footer}>
          <a href="#">
            ©{new Date().getFullYear()} All rights reserved by BigTopa
          </a>
          <a href="https://bigtopa.com/index.html">Terms of Service</a>
          <a href="https://policy.app.bigtopa.com/bigtopa/pp.html">
            Privacy Policy
          </a>
        </footer>
      </section>
    </main>
  );
};

export default TenantHubAuthLayout;
