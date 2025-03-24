import Link from "next/link";
import React from "react";
import styles from "./page.module.scss";
import imagePaths from "configs/images";
import UserMenu from "@atomic/organism/UserMenu/User.component";
import TenantName from "./partials/TenantName";
import HomepageToggleMenu from "@atomic/organism/UserMenu/HomepageToggleMenu.component";

interface HeaderProps {
  params: Params;
}
const TenantHeader = (props: HeaderProps) => {
  const tenant = props?.params?.tenant;

  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`} className={styles.header__logo}>
          <img
            src={imagePaths.tenant.logo(tenant, true)}
            alt="Logo"
            width={48}
            height={48}
          />
          <TenantName />
        </Link>
      </div>
      {/* <HomepageToggleMenu /> */}

      <UserMenu />
    </header>
  );
};

export default TenantHeader;
