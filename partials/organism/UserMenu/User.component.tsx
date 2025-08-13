"use client";
import Avatar, { AvatarProps } from "@atomic/atoms/Avatar/Avatar.component";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
import {
  faUser,
  faRightFromBracket,
  faRightToBracket,
  faHeadset,
} from "@fortawesome/pro-regular-svg-icons";
import imagePaths from "configs/images";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useMemo, useState } from "react";
import routes from "routes";
import styles from "./UserMenu.module.scss";
import Link from "next/link";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faCommentLines,
  faCameraWeb,
  faCircleUser,
  faHeadphones,
} from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import {
  useToCreateDirectCallMeetup,
  useToCreateOneToOneMeetup,
} from "hooks/api/meetup/useToCreateNewMeetup";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import QuickNavigation from "./QuickNavigation/QuickNavigation.component";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import NotificationMenu from "../NotificationMenu/NotificationMenu.component";
import { usePanel } from "context/Panel.context";
import QuickContract from "./QuickContract/QuickContract.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComments, faWebcam } from "@fortawesome/pro-solid-svg-icons";
import { useMeetupContext } from "context/Meetup.context";
import notification from "library/notification";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { RoleAccessEnum } from "@type/graphql";

const UserMenu = () => {
  const { id: tenant } = useTenant();
  const { existInTenant } = useUser();
  const isMd = useMediaQuery("md");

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
        initialTheme = localStorage.getItem("theme");
        document.body.classList.remove(`${initialTheme}-theme`);
      }
    }
  };

  return (
    <div className="flex items-center">
      {isMd ? null : (
        <>
          <QuickContract />
          <QuickNavigation />
          <NotificationMenu />
        </>
      )}

      {/* <IconButton
        size={"2.1875rem"}
        icon={faBell}
        variant="outline"
        className="mr-5"
      /> */}
      <UserAvatarWithMenu />
    </div>
  );
};

type UserPopupMenu = {
  userInfo: UserProfile;
};

export const UserPopupMenu = ({ userInfo }: UserPopupMenu) => {
  const navigation = useNavigation();
  const router = useRouter();
  const user = useUser();
  const { startConversation, loading: startConversationLoading } =
    useStartConversation();
  const { handleCreateOneToOneMeetup, crateMeetupLoading } =
    useToCreateOneToOneMeetup();
  const { handleCreateDirectCallMeetup, crateDirectCallLoading } =
    useToCreateDirectCallMeetup();
  const params = useParams();
  const isMd = useMediaQuery("md");
  const { closePanel } = usePanel();
  const { meetupDirectCall } = useMeetupContext();
  const { currentLibraryAccess } = useUserRoleAccess();
  const meetupAccess = currentLibraryAccess?.meetups;
  const searchParams = useSearchParams();
  const chatId = params?.chat || searchParams.get("chatId");

  const handleRedirectUserProfile = () => {
    let route = navigation.toSpace({
      page: routes.library.participants,
      extension: [userInfo!._id],
      keepContext: true,
    });
    if (chatId) {
      route = navigation.toSpace({
        page: routes.library.messages,
        extension: [
          chatId,
          "conversation",
          routes.library.participants,
          userInfo?._id,
        ],
      });
    }
    router.push(route);
    if (isMd) {
      closePanel("right");
    }
  };
  // console.log({ userInfo, userId });

  // if (userInfo?._id === userId) {
  //   return null;
  // }

  const onCreateDirectCall = async (member: Member) => {
    try {
      meetupDirectCall.setDirectCallState({
        ...meetupDirectCall?.state,
        show: true,
        userSide: "Caller",
        callerData: {
          userId: user?.id,
          displayName: user?.name,
          ...user,
        },
        receiverData: {
          ...member,
          userId: member?._id,
        },
      });
      await handleCreateDirectCallMeetup(member);
      meetupDirectCall.setDirectCallState((pre) => ({
        ...pre,
        actionButDisable: false,
      }));
    } catch (error) {
      console.log(error);
      notification("error", "Not able to create Direct Call");
    }
  };

  return (
    <div className={styles.userPopupMenu}>
      {userInfo?._id !== user?.id &&
        meetupAccess?.call === RoleAccessEnum.Create &&
        (crateDirectCallLoading ? (
          <Spinner size={15} variant="primary" />
        ) : (
          <IconButton
            onClick={() => onCreateDirectCall(userInfo)}
            icon={faHeadphones}
            size={25}
            iconSize={15}
          />
        ))}

      {startConversationLoading ? (
        <Spinner size={15} variant="primary" />
      ) : (
        <IconButton
          onClick={() => {
            startConversation([userInfo?._id!]);

            // router.push(
            //   navigation.toSpace({
            //     page: routes.library.participants,
            //     extension: [userInfo?._id!, "message"],
            //     queryParams: {
            //       [SearchParams.MEMBER_NAME]: userInfo?.displayName!,
            //     },
            //   }),
            // );
          }}
          icon={faCommentLines}
          size={25}
          iconSize={15}
        />
      )}
      {userInfo?._id !== user?.id &&
        meetupAccess?.meet === RoleAccessEnum.Create &&
        (crateMeetupLoading ? (
          <Spinner size={15} variant="primary" />
        ) : (
          <IconButton
            onClick={() => handleCreateOneToOneMeetup(userInfo)}
            icon={faCameraWeb}
            size={25}
            iconSize={15}
          />
        ))}
      {currentLibraryAccess?.directMessages !== RoleAccessEnum.Na && (
        <IconButton
          onClick={handleRedirectUserProfile}
          icon={faCircleUser}
          size={25}
          iconSize={15}
        />
      )}
    </div>
  );
};

export default UserMenu;

type UserAvatarWithMenuProps = {
  avatarProps?: AvatarProps;
};
export const UserAvatarWithMenu = ({
  avatarProps,
}: UserAvatarWithMenuProps) => {
  const { id: tenant } = useTenant();
  const { id: user, existInTenant } = useUser();
  const { signOut } = useAuthMethod();
  const isMd = useMediaQuery("md");
  const router = useRouter();
  const menus = useMemo(() => {
    let menu: TMenu[] = [];

    if (user) {
      menu = [
        {
          title: "Profile",
          icon: faUser,
          handler: () => router.push(`/${tenant}/${routes.userProfile}`),
          // url: `/${tenant}/${routes.userProfile}`,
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
        {
          title: "Login",
          icon: faRightToBracket,
          // url: `/${tenant}/login`,
          handler: () => router.push(`/${tenant}/login`),
        },
        {
          title: "Sign Up",
          icon: faRightToBracket,
          // url: `/${tenant}/signup`,
          handler: () => router.push(`/${tenant}/signup`),
        },
      ];
    }
    return menu;
  }, [isMd, router, signOut, tenant, user]);

  return (
    <Menu items={menus}>
      <Avatar
        size="2.1875rem"
        src={imagePaths.profile(tenant, user, "avatar", true)}
        status={user ? "online" : "offline"}
        isUser={!!user}
        className="pointer font-semibold"
        {...avatarProps}
      />
    </Menu>
  );
};

export const MobileSidePanelMenu = () => {
  const iconStyle = {
    height: 35,
    width: 35,
    border: "1px solid var(--border-light)",
  };

  return (
    <div className="py-4 w-full flex items-center justify-center">
      <UserAvatarWithMenu
        avatarProps={{
          className: "pointer font-semibold mr-4",
          statusPosition: "bottom-right",
        }}
      />
      <NotificationMenu
        iconButtonProps={{
          style: iconStyle,
        }}
      />
      <QuickNavigation
        iconButtonProps={{
          style: iconStyle,
        }}
      />
      <QuickContract
        iconButtonProps={{
          style: iconStyle,
        }}
      />
    </div>
  );
};

const menuItems = [
  { icon: <FontAwesomeIcon icon={faHeadset} />, label: "Audio" },
  { icon: <FontAwesomeIcon icon={faComments} />, label: "Chat" },
  { icon: <FontAwesomeIcon icon={faUser} />, label: "Profile" },
  { icon: <FontAwesomeIcon icon={faWebcam} />, label: "Video" },
];

export const CircularMenu = () => {
  const radius = 60;
  const centerX = 80;
  const centerY = 80;
  const angleStep = Math.PI / (menuItems.length - 1);

  return (
    <div className="relative w-48 h-24 flex justify-center items-end">
      <div className="absolute w-48 h-24 bg-white rounded-t-full shadow-lg"></div>
      {menuItems.map((item, index) => {
        const angle = Math.PI + index * angleStep;
        const x = centerX + Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;

        return (
          <div
            key={index}
            className="absolute flex flex-col items-center justify-center"
            style={{ left: `${x}px`, top: `${y}px` }}
          >
            {item.icon}
            <span className="text-xs">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
};
