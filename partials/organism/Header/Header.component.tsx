import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { faUser } from "@fortawesome/pro-light-svg-icons";
import { faTableCellsLarge } from "@fortawesome/pro-regular-svg-icons";
import { useUser } from "context/Auth.context";
import Link from "next/link";
import React from "react";

import styles from "./Header.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "hooks/useSpace";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";

const Header = () => {
  const user = useUser();
  const { space, breadcrumbs } = useSpace();
  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <img className={styles.header__logo} src="https://app.blending101.com/logo_small.svg" alt="Blending101 Logo" />
        <div className={styles.header__breadcrumbs}>
          <Link href={"/"}>
            <Icon icon={faTableCellsLarge} size={18} />
            Spaces
          </Link>
          <Link href={"#"}>
            <Icon icon={faChevronRight} size={16} />
            {space?.name}
          </Link>
          {breadcrumbs.map((link) => (
            <Link key={link.label} href={link.url}>
              <Icon icon={faChevronRight} size={16} />
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <Avatar size="3.5rem" src={user?.image} />
      {/* {user ? (
        <button className={styles.user}>
          {user?.image ? (
            <img className={styles.header__logo} src={user?.image} alt="Blending101 Logo" />
          ) : (
            <Icon icon={faUser} size={20} />
          )}
        </button>
      ) : null} */}
    </header>
  );
};

export default Header;
