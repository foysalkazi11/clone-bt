import { useApolloClient } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faUser, faRightFromBracket } from "@fortawesome/pro-light-svg-icons";
import { signOut } from "aws-amplify/auth";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useRouter } from "next/navigation";
import React from "react";
import routes from "routes";

const UserMenu = () => {
  const { id } = useTenant();
  const { image } = useUser();
  const { signOut: clearUser } = useAuthMethod();

  const router = useRouter();
  const client = useApolloClient();

  return (
    <Menu
      items={[
        { title: "Profile", icon: faUser, url: `/${id}/${routes.userProfile}` },
        {
          title: "Log Out",
          icon: faRightFromBracket,
          handler: async () => {
            clearUser();
            await client.clearStore();
            await signOut();
            router.push(`/${id}`);
          },
        },
      ]}
    >
      <Avatar size="3.5rem" src={image} />
    </Menu>
  );
};

export default UserMenu;
