import Link from "next/link";
import React from "react";

import styles from "./page.module.scss";
import imagePaths from "configs/images";
import UserMenu from "@atomic/organism/UserMenu/User.component";
import Breadcrumb from "@atomic/molecules/Breadcrumb/Breadcrumb.component";
// import { useTenant } from "context/Tenant.context";

interface HeaderProps {
  params: Params;
}
const SpaceHeader = async ({ params }: HeaderProps) => {
  const { tenant } = params;
  // const { name } = useTenant();

  return (
    <header className={`${styles.header} ${styles["header--space"]}`}>
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`} className={styles.header__logo}>
          <img
            src={imagePaths.tenant.logo(tenant, true)}
            alt="Blending101 Logo"
            width={48}
            height={48}
          />
          <h2 style={{  textTransform: "capitalize" }}>{tenant}</h2>
        </Link>
        <Breadcrumb {...params} />
      </div>
      <UserMenu />
    </header>
  );
};

export default SpaceHeader;
