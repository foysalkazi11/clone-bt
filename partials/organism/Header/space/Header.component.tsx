import { faChevronRight } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import React from "react";

import styles from "./Header.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import UserMenu from "../../UserMenu/User.component";
import imagePaths from "configs/images";
import { SpaceQuery } from "@type/graphql";
import Breadcrumb from "./partials/Breadcrumb";
import { faHome } from "@fortawesome/pro-solid-svg-icons";

interface HeaderProps {
  isHome?: boolean;
  tenant: string;
  tenantName: string;
  space?: SpaceQuery["getSpaceById"];
  type: "DISCOVERY" | "SPACE";
}

const Header = (props: HeaderProps) => {
  const { isHome, tenant, tenantName, type } = props;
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
          <h2>{tenantName}</h2>
        </Link>
        {type === "SPACE" && (
          <div className={styles.header__breadcrumbs}>
            <Link href={`/${tenant}`}>
              <Icon icon={faHome} size={16} />
            </Link>
            <Link
              className={isHome ? styles.active : ""}
              href={`/${tenant}/space/home/participants`}
            >
              <Icon icon={faChevronRight} size={16} />
              Space Hub
            </Link>
            <Breadcrumb isHome={isHome!} space={props.space!} />
          </div>
        )}
      </div>
      <UserMenu />
    </header>
  );
};

export default Header;
