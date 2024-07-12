"use client";
import Link from "next/link";
import React from "react";

import styles from "./Header.module.scss";
import UserMenu from "../../UserMenu/User.component";
import imagePaths from "configs/images";
import { SpaceQuery } from "@type/graphql";
import Breadcrumb from "./partials/Breadcrumb";
import { useParams, usePathname } from "next/navigation";

interface HeaderProps {
  isHome?: boolean;
  tenant: string;
  tenantName: string;
  space?: SpaceQuery["getSpaceById"];
  type: "DISCOVERY" | "SPACE";
}

const Header = (props: HeaderProps) => {
  const { tenant, tenantName } = props;

  // if it is login page or invite page, don't show header
  const { space } = useParams<Params>();
  const pathName = usePathname();
  const showHeader = pathName === `/${tenant}` || space;
  if (!showHeader) return <></>;

  return (
    <header
      className={`${styles.header} ${space ? styles["header--space"] : ""}`}
    >
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`} className={styles.header__logo}>
          <img
            src={imagePaths.tenant.logo(tenant, true)}
            alt="Blending101 Logo"
            width={48}
            height={48}
          />
          <h2>{tenantName}</h2>
        </Link>
        <Breadcrumb />
      </div>
      <UserMenu />
    </header>
  );
};

export default Header;
