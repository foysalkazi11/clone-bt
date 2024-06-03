import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { faTableCellsLarge } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import React from "react";

import styles from "./Spaceheader.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "context/Space.context";
import UserMenu from "../UserMenu/User.component";
import imagePaths from "configs/images";
import { SpaceQuery } from "@type/graphql";

interface HeaderProps {
  isHome: boolean;
  tenant: string;
  space: SpaceQuery["getSpaceById"];
}
const Header = (props: HeaderProps) => {
  const { isHome, tenant, space } = props;
  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`}>
          <img
            className={styles.header__logo}
            src={imagePaths.tenant.logo(tenant, true)}
            alt="Blending101 Logo"
          />
        </Link>
        <div className={styles.header__breadcrumbs}>
          <Link
            className={isHome ? styles.active : ""}
            href={`/${tenant}/space/home/participants`}
          >
            <Icon icon={faTableCellsLarge} size={18} />
            Space Hub
          </Link>
          {!isHome && (
            <Link className={styles.active} href={"#"}>
              <Icon icon={faChevronRight} size={16} />
              {space?.name}
            </Link>
          )}
        </div>
      </div>
      <UserMenu />
    </header>
  );
};

export default Header;
