import { useApolloClient } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { faUser, faRightFromBracket, faRightToBracket } from "@fortawesome/pro-light-svg-icons";
import { signOut } from "aws-amplify/auth";
import imagePaths from "configs/images";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useRouter } from "next/navigation";
import React, { useMemo } from "react";
import routes from "routes";
import styles from "./UserMenu.module.scss";
import Link from "next/link";

const UserMenu = () => {
  const { id: tenant } = useTenant();
  const { id: user, name, existInTenant } = useUser();
  const { signOut: clearUser } = useAuthMethod();

  const router = useRouter();
  const client = useApolloClient();
  const isMd = useMediaQuery("md");

  const menus = useMemo(() => {
    let menu: TMenu[] = [{ title: "Profile", icon: faUser, url: `/${tenant}/${routes.userProfile}` }];

    if (user) {
      menu.push({
        title: "Log Out",
        icon: faRightFromBracket,
        handler: async () => {
          clearUser();
          await client.clearStore();
          await signOut();
          router.push(`/${tenant}`);
        },
      });
    }

    if (isMd && !user) {
      menu = [
        ...menu,
        { title: "Login", icon: faRightToBracket, url: `/${tenant}/login` },
        { title: "Sing Up", icon: faRightToBracket, url: `/${tenant}/signup` },
      ];
    }
    return menu;
  }, [clearUser, client, isMd, router, tenant, user]);

  if (!existInTenant && !isMd) {
    return (
      <div className={styles.auth}>
        <Link className={styles.auth__login} href={`/${tenant}/login`}>
          Log in
        </Link>
        <Link className={styles.auth__signup} href={`/${tenant}/signup`}>
          Sign Up
        </Link>
      </div>
    );
  }

  return (
    <Menu items={menus}>
      <Avatar size="3.5rem" src={imagePaths.profile(tenant, user, "avatar", true)} status="online" />
    </Menu>
  );
};

export default UserMenu;
