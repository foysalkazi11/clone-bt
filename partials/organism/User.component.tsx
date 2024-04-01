import { useApolloClient } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faUser, faRightFromBracket } from "@fortawesome/pro-light-svg-icons";
import { signOut } from "aws-amplify/auth";
import imagePaths from "configs/images";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useRouter } from "next/navigation";
import React from "react";
import routes from "routes";

const UserMenu = () => {
  const { id: tenant } = useTenant();
  const { id: user } = useUser();
  const { signOut: clearUser } = useAuthMethod();

  const router = useRouter();
  const client = useApolloClient();

  return (
    <Menu
      items={[
        { title: "Profile", icon: faUser, url: `/${tenant}/${routes.userProfile}` },
        {
          title: "Log Out",
          icon: faRightFromBracket,
          handler: async () => {
            clearUser();
            await client.clearStore();
            await signOut();
            router.push(`/${tenant}`);
          },
        },
      ]}
    >
      <Avatar size="3.5rem" src={imagePaths.profile(tenant, user, "avatar", true)} status="online" />
    </Menu>
  );
};

export default UserMenu;
