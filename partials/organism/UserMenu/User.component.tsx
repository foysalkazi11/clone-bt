"use client";
import { useApolloClient } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import {
  faUser,
  faRightFromBracket,
  faRightToBracket,
  faSunBright,
  faMoonStars,
} from "@fortawesome/pro-regular-svg-icons";
import imagePaths from "configs/images";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useMemo } from "react";
import routes from "routes";
import styles from "./UserMenu.module.scss";
import Link from "next/link";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/pro-solid-svg-icons";
import {
  faCommentLines,
  faCameraWeb,
  faPhone,
  faPersonCircleCheck,
  faEllipsisV,
  faCommentSlash,
  faCircleUser,
} from "@fortawesome/pro-light-svg-icons";
import { useMutation, useQuery } from "@apollo/client";
import { EDIT_TENANT_THEME } from "@graphql/tenant.graphql";
import { useTheme } from "context/Theme.context";
import { TippyPopover } from "library/tippy";
import useNavigation from "hooks/useNavigation";
import { SearchParams } from "../Threads/types/enums";
import {
  TOneToOneMeetupInput,
  useToCreateOneToOneMeetup,
} from "hooks/api/meetup/useToCreateNewMeetup";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification from "@atomic/atoms/Notification.component";

const UserMenu = () => {
  const { id: tenant } = useTenant();
  const { space } = useParams();
  const { id: user, existInTenant } = useUser();
  const { signOut } = useAuthMethod();
  const { theme, toggleTheme } = useTheme();

  const isMd = useMediaQuery("md");
  const menus = useMemo(() => {
    let menu: TMenu[] = [];

    if (user) {
      menu = [
        {
          title: "Profile",
          icon: faUser,
          url: `/${tenant}/${routes.userProfile}`,
        },
        {
          title: "Log Out",
          icon: faRightFromBracket,
          handler: () => signOut(`/${tenant}`),
        },
      ];
    }

    if (isMd && !user) {
      menu = [
        ...menu,
        { title: "Login", icon: faRightToBracket, url: `/${tenant}/login` },
        { title: "Sign Up", icon: faRightToBracket, url: `/${tenant}/signup` },
      ];
    }
    return menu;
  }, [isMd, signOut, tenant, user]);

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

  const removeOldClass = async () => {
    let initialTheme: any;
    if (typeof window !== "undefined") {
      if (localStorage.getItem("theme")) {
        initialTheme = await localStorage.getItem("theme");
        document.body.classList.remove(`${initialTheme}-theme`);
      }
    }
  };

  return (
    <div className="d-flex ai-center">
      {/* <div className={styles.counterContainer}>

      <div className={styles.counterContainer}>
        <IconButton size={"3.5rem"} style={{ backgroundColor: "#D9D9D9" }}>
          <FontAwesomeIcon icon={faBell} color="#3E3E3E" />
        </IconButton>
        <span className={styles.counterContainer__counter}>{2}</span>
      </div> */}
      {/* {space && (
        <IconButton
          size={"3.5rem"}
          icon={theme === "dark" ? faMoonStars : faSunBright}
          variant="outline"
          className="mr-20"
          onClick={toggleTheme}
        />
      )} */}
      <IconButton
        size={"3.5rem"}
        icon={faBell}
        variant="outline"
        className="mr-20"
      />
      <Menu items={menus}>
        <Avatar
          size="3.5rem"
          src={imagePaths.profile(tenant, user, "avatar", true)}
          status={user ? "online" : "offline"}
          isUser={!!user}
          className="pointer"
        />
      </Menu>
    </div>
  );
};

type UserPopupMenu = {
  userInfo: UserProfile;
};

export const UserPopupMenu = ({ userInfo }: UserPopupMenu) => {
  const navigation = useNavigation();
  const router = useRouter();
  const { id: userId } = useUser();
  const { handleCreateOneToOneMeetup, crateMeetupLoading } =
    useToCreateOneToOneMeetup();
  // console.log({ userInfo, userId });

  const createNewMeetup = async (member: Member) => {
    try {
      const input: TOneToOneMeetupInput = {
        meetupName: member?.displayName || "",
        description: `Meet with ${member?.displayName}`,
        participants: {
          id: member?._id || "",
          email: member?.email || "",
        },
        userId: member?._id || "",
      };
      const response = await handleCreateOneToOneMeetup(input);

      router.push(
        navigation.toSpace({
          page: routes.library.participants,
          extension: [member?._id!, "mirror"],
          queryParams: {
            [SearchParams.MEMBER_NAME]: member?.displayName!,
            meetup: response?.id || "",
          },
        }),
      );
    } catch (error) {
      console.log(error);
      notification("error", "Create Meetup Failed");
    }
  };

  return (
    <div className={styles.userPopupMenu}>
      <IconButton
        onClick={() =>
          router.push(
            navigation.toSpace({
              page: routes.library.participants,
              extension: [userInfo?._id!, "message"],
              queryParams: {
                [SearchParams.MEMBER_NAME]: userInfo?.displayName!,
              },
            }),
          )
        }
        icon={faCommentLines}
        size={25}
        iconSize={15}
      />
      {userInfo?._id !== userId &&
        (crateMeetupLoading ? (
          <Spinner size={25} variant="primary" />
        ) : (
          <IconButton
            onClick={() => createNewMeetup(userInfo)}
            icon={faCameraWeb}
            size={25}
            iconSize={15}
          />
        ))}

      <IconButton
        onClick={() =>
          router.push(
            navigation.toSpace({
              page: routes.library.participants,
              extension: [userInfo!._id],
            }),
          )
        }
        icon={faCircleUser}
        size={25}
        iconSize={15}
      />
    </div>
  );
};

export default UserMenu;
