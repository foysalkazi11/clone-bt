import Link from "next/link";
import React from "react";
import Image from "next/image";

import styles from "./page.module.scss";
import imagePaths from "configs/images";
import UserMenu from "@atomic/organism/UserMenu/User.component";
import TenantName from "./partials/TenantName";
import Picture from "@atomic/atoms/Picture.component";
import pushNotification from "utils/ui/pushNotification";

interface HeaderProps {
  params: Params;
}
const TenantHeader = (props: HeaderProps) => {
  const tenant = props.params.tenant;
  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`} className={styles.header__logo}>
          <img
            src={imagePaths.tenant.logo(tenant, true)}
            alt="Blending101 Logo"
            width={48}
            height={48}
          />
          <TenantName />
        </Link>
      </div>
      <UserMenu />
    </header>
  );
};

export default TenantHeader;
