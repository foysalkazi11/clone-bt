import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { faRightFromBracket, faTableCellsLarge, faUser } from "@fortawesome/pro-regular-svg-icons";
import { useUser } from "context/Auth.context";
import Link from "next/link";
import React from "react";

import styles from "./Header.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "hooks/useSpace";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import routes from "routes";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { signOut } from "aws-amplify/auth";
import { toastError } from "utils/toast";
import { useRouter } from "next/navigation";

const Header = () => {
  const user = useUser();
  const router = useRouter();
  const { isHome, tenant, space } = useSpace();
  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`}>
          <img
            className={styles.header__logo}
            src="https://app.blending101.com/logo_small.svg"
            alt="Blending101 Logo"
          />
        </Link>
        <div className={styles.header__breadcrumbs}>
          <Link className={isHome ? styles.active : ""} href={`/${tenant}/home/participants`}>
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
      <Menu
        items={[
          { title: "Profile", icon: faUser, url: `/${tenant}/${routes.userProfile}` },
          {
            title: "Log Out",
            icon: faRightFromBracket,
            handler: async () => {
              try {
                await signOut();
                router.push(`/${tenant}`);
              } catch (error: any) {
                toastError("Error signing out: ", error.message);
              }
            },
          },
        ]}
      >
        <Avatar size="3.5rem" src={user?.image} />
      </Menu>
      {/* <Link href={`/${tenant}/${routes.userProfile}`}>
      </Link> */}
    </header>
  );
};

export default Header;
