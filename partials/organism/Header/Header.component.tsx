import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import image from "next/image";
import Link from "next/link";
import React from "react";
import routes from "routes";

import styles from "./Header.module.scss";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faUser, faRightFromBracket } from "@fortawesome/pro-light-svg-icons";
import { signOut } from "aws-amplify/auth";
import router from "next/router";
import { toastError } from "utils/toast";
import UserMenu from "../User.component";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";

interface HeaderProps {
  tenant: string;
}
const Header = (props: HeaderProps) => {
  const { tenant } = props;
  const { existInTenant } = useUser();
  const { logo } = useTenant();
  console.log(logo);

  return (
    <header className={styles.header}>
      <Link href={`/${tenant}`}>
        <img className={styles.header__logo} src={logo} alt="Header" />
      </Link>
      <nav className={styles.header__navigation}>
        <HideOnMobile>
          <div className={styles.header__social}>
            <IconButton variant="white" size={30}>
              <img src="/social/facebook.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/instagram.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/pinterest.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/youtube.svg" alt="Icons" height="15px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/twitter.svg" alt="Icons" height="20px" />
            </IconButton>
          </div>
        </HideOnMobile>
        {existInTenant ? (
          <UserMenu />
        ) : (
          <div className={styles.auth}>
            <Link className={styles.auth__login} href={`/${tenant}/login`}>
              Log in
            </Link>
            <Link className={styles.auth__signup} href={`/${tenant}/signup`}>
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
