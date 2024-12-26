import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import React from "react";
import styles from "./Header.module.scss";
import { useTenant } from "context/Tenant.context";
import UserMenu from "../UserMenu/User.component";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import { getTenantImage } from "configs/images";

interface HeaderProps {
  tenant: string;
}
const Header = (props: HeaderProps) => {
  const { tenant } = props;
  return (
    <header className={styles.header}>
      <Link href={`/${tenant}`}>
        <img
          className={styles.header__logo}
          src={getTenantImage("logo", tenant)}
          alt="Header"
        />
      </Link>
      <nav className={styles.header__navigation}>
        {/* <HideOnMobile>
          <div className={styles.header__social}>
            <IconButton variant="white" size={30}>
              <img src="/assets/images/social/facebook.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/assets/images/social/instagram.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/assets/images/social/pinterest.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/assets/images/social/youtube.svg" alt="Icons" height="15px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/assets/images/social/twitter.svg" alt="Icons" height="20px" />
            </IconButton>
          </div>
        </HideOnMobile> */}

        <UserMenu />
      </nav>
    </header>
  );
};

export default Header;
