import Link from "next/link";
import React from "react";

import styles from "./page.module.scss";
import imagePaths from "configs/images";
import UserMenu from "@atomic/organism/UserMenu/User.component";
import Breadcrumb from "@atomic/molecules/Breadcrumb/Breadcrumb.component";
import TenantName from "app/[tenant]/@header/partials/TenantName";

interface HeaderProps {
  params: Promise<Params>;
}
const SpaceHeader = async ({ params }: HeaderProps) => {
  const resolvedParams = await params;
  const { tenant } = resolvedParams;
  return (
    <header className={`${styles.header} ${styles["header--space"]}`}>
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`} className={styles.header__logo}>
          <img
            src={imagePaths.tenant.logo(tenant, true)}
            alt={`${tenant}`}
            width={48}
            height={48}
          />
          <TenantName />
        </Link>
        <Breadcrumb {...resolvedParams} />
      </div>
      <UserMenu />
    </header>
  );
};

export default SpaceHeader;
