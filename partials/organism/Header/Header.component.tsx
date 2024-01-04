import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { faUser } from "@fortawesome/pro-light-svg-icons";
import { faTableCellsLarge } from "@fortawesome/pro-regular-svg-icons";
import { useUser } from "context/Auth.context";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import routes from "routes";

import styles from "./Header.module.scss";
import { useSpace } from "app/[space]/layout";
import Icon from "@atomic/atoms/Icon/Icon.component";

export type TBreadcrumb = { label: string; url: string };

interface HeaderProps {
  links?: TBreadcrumb[];
}

const Header = (props: HeaderProps) => {
  const { links = [] } = props;
  const user = useUser();
  const { space } = useSpace();

  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <img className={styles.header__logo} src="/logo_small.svg" alt="Blending101 Logo" />
        <div className={styles.header__breadcrumbs}>
          <Link href={routes.spaces.joined}>
            <Icon icon={faTableCellsLarge} size={18} />
            Spaces
          </Link>
          <Link href={"#"}>
            <Icon icon={faChevronRight} size={16} />
            {space?.name}
          </Link>
          {links.map((link) => (
            <Link key={link.label} href={link.url}>
              <Icon icon={faChevronRight} size={16} />
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      {user ? (
        <button className={styles.user}>
          {user?.image ? (
            <img className={styles.header__logo} src={user?.image} alt="Blending101 Logo" />
          ) : (
            <Icon icon={faUser} size={20} />
          )}
        </button>
      ) : null}
    </header>
  );
};

export default Header;
