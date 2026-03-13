"use client";
import {
  AccessControlType,
  EntityRoleEnum,
  GetMyAccessInfoGlobalQuery,
  LibraryAccessControlType,
  RoleTypeForRoleManager,
  SettingsAccessControlType,
  SpacesAccessControlType,
} from "@type/graphql";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { RoleAccessEnum } from "@type/graphql";
import { useParams, usePathname } from "next/navigation";
import { useQuery } from "@apollo/client";
import {
  GET_MY_ACCESS_INFO_GLOBAL,
  GET_ROLE_ACCESS_INFO_GLOBAL,
} from "@graphql/user.graphql";
import { useUser } from "./Auth.context";
import { defaultUserAccess } from "utils/access/accessCheck";
interface MenuItem {
  link: string;
  title: string;
  icon: any;
  iconSolid?: any;
  submenu?: MenuItem[];
}

type MenuType = "library" | "settings" | "spaces";

interface UserRoleContextType {
  currentUserAccess: AccessControlType;
  currentLibraryAccess: LibraryAccessControlType;
  currentSettingAccess: SettingsAccessControlType;
  currentSpaceAccess: SpacesAccessControlType;
  accessibleMenu: (menuItems: MenuItem[], menuType?: MenuType) => MenuItem[];
  isNotShowUserMessage: boolean;
  hasAccessData: boolean;
  // defaultRoleAccess: {
  //   userDefaultRoleAccess: AccessControlType;
  //   defaultLibraryAccess: LibraryAccessControlType;
  //   defaultSettingAccess: SettingsAccessControlType;
  //   defaultSpaceAccess: SpacesAccessControlType;
  // };
}

const UserRoleAccessContext = createContext<UserRoleContextType | undefined>(
  undefined,
);

interface UserRoleProviderProps {
  children: ReactNode;
}

const UserRoleAccessProvider: React.FC<UserRoleProviderProps> = ({
  children,
}) => {
  // const [currentUserAccess, setCurrentUserAccess] =
  //   useState<AccessControlType>(defaultUserAccess);
  const { tenant, space, room, meetup, eventId } = useParams();
  const pathname = usePathname();
  const isEventRoute = !!eventId || pathname?.includes("/event/");
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const isHome = space ? space === "home" : true;
  const isEventRoute = !!eventId || pathname?.includes("/event/");
  const user = useUser();

  // const entityRoleSelect = React.useMemo(() => {
  //   let entityRole = EntityRoleEnum.Tenant;
  //   if (isMeetup) {
  //     entityRole = EntityRoleEnum.Meet;
  //   } else if (isRoom) {
  //     entityRole = EntityRoleEnum.Room;
  //   } else if (!isHome) {
  //     entityRole = EntityRoleEnum.Room;
  //   } else {
  //     entityRole = EntityRoleEnum.Tenant;
  //   }
  //   return entityRole;
  // }, [isHome, isMeetup, isRoom]);

  const { data, refetch } = useQuery(GET_MY_ACCESS_INFO_GLOBAL, {
    variables: {
      input: {
        tenantId: (tenant as string) || "",
        spaceId: (space as string) || "home",
        roomId: isRoom ? (room as string) : "",
        meetId: isMeetup ? (meetup as string) : "",
        userId: user?.id || "",
      },
    },
    skip: isEventRoute,
    errorPolicy: "ignore",
  });

  useEffect(() => {
    if (!isEventRoute) {
      refetch();
    }
  }, [tenant, space, room, meetup, refetch, isEventRoute]);

  // const { data: roleAccessInfoGlobal, refetch: roleAccessInfoGlobalRefetch } =
  //   useQuery(GET_ROLE_ACCESS_INFO_GLOBAL, {
  //     variables: {
  //       input: {
  //         tenantId: (tenant as string) || "",
  //         spaceId: (space as string) || "home",
  //         roomId: isRoom ? (room as string) : "",
  //         meetId: isMeetup ? (meetup as string) : "",
  //         role: RoleTypeForRoleManager.User,
  //         entityType: entityRoleSelect,
  //       },
  //     },
  //   });

  // const userDefaultRoleAccess = React.useMemo(
  //   () => roleAccessInfoGlobal?.getARoleAccessInfoGlobal || defaultUserAccess,
  //   [roleAccessInfoGlobal?.getARoleAccessInfoGlobal],
  // );
  // const defaultLibraryAccess = React.useMemo(
  //   () =>
  //     !isHome
  //       ? userDefaultRoleAccess?.entityAccess?.library
  //       : userDefaultRoleAccess?.tenantAccess?.hubAccess?.library,
  //   [
  //     userDefaultRoleAccess?.entityAccess?.library,
  //     userDefaultRoleAccess?.tenantAccess?.hubAccess?.library,
  //     isHome,
  //   ],
  // );

  // const defaultSettingAccess = React.useMemo(
  //   () =>
  //     !isHome
  //       ? userDefaultRoleAccess?.entityAccess?.settings
  //       : userDefaultRoleAccess?.tenantAccess?.hubAccess?.settings,
  //   [
  //     userDefaultRoleAccess?.entityAccess?.settings,
  //     userDefaultRoleAccess?.tenantAccess?.hubAccess?.settings,
  //     isHome,
  //   ],
  // );
  // const defaultSpaceAccess = React.useMemo(
  //   () =>
  //     !isHome
  //       ? userDefaultRoleAccess?.entityAccess?.spaces
  //       : userDefaultRoleAccess?.tenantAccess?.hubAccess?.spaces,
  //   [
  //     userDefaultRoleAccess?.entityAccess?.spaces,
  //     userDefaultRoleAccess?.tenantAccess?.hubAccess?.spaces,
  //     isHome,
  //   ],
  // );

  const currentUserAccess = React.useMemo(
    () => data?.getMyAccessInfoGlobal || defaultUserAccess,
    [data?.getMyAccessInfoGlobal],
  );

  const hasAccessData = !!data?.getMyAccessInfoGlobal;

  const useEntityLibrary = !isHome || isMeetup || isRoom;

  const currentLibraryAccess = React.useMemo(
    () =>
      useEntityLibrary
        ? currentUserAccess?.entityAccess?.library
        : currentUserAccess?.tenantAccess?.hubAccess?.library,
    [
      currentUserAccess?.entityAccess?.library,
      currentUserAccess?.tenantAccess?.hubAccess?.library,
      useEntityLibrary,
    ],
  );

  const currentSettingAccess = React.useMemo(
    () =>
      !isHome
        ? currentUserAccess?.entityAccess?.settings
        : currentUserAccess?.tenantAccess?.hubAccess?.settings,
    [
      currentUserAccess?.entityAccess?.settings,
      currentUserAccess?.tenantAccess?.hubAccess?.settings,
      isHome,
    ],
  );
  const currentSpaceAccess = React.useMemo(
    () =>
      !isHome
        ? currentUserAccess?.entityAccess?.spaces
        : currentUserAccess?.tenantAccess?.hubAccess?.spaces,
    [
      currentUserAccess?.entityAccess?.spaces,
      currentUserAccess?.tenantAccess?.hubAccess?.spaces,
      isHome,
    ],
  );

  const accessibleMenu = React.useCallback(
    (menuItems: MenuItem[], menuType: MenuType = "library") => {
      // console.log({ currentUserAccess });

      const hasAccess = (title: string): boolean => {
        // Get the appropriate access object based on menuType and isHome
        const access = isHome
          ? currentUserAccess.tenantAccess.hubAccess[menuType]
          : currentUserAccess.entityAccess[menuType];

        const accessKey = title.toLowerCase().replace(/\s+/g, "");
        const accessMenu = access[accessKey as keyof typeof access];

        if (menuType === "library" && title === "Direct Messages") {
          const access = isHome
            ? currentUserAccess.tenantAccess.hubAccess[menuType]
            : currentUserAccess.entityAccess[menuType];
          const libraryAccess = access.directMessages;

          return typeof libraryAccess === "object"
            ? (libraryAccess as { root: RoleAccessEnum }).root !==
                RoleAccessEnum.Na
            : libraryAccess !== RoleAccessEnum.Na;
        }
        if (menuType === "library" && title === "Toolbox") {
          const access = isHome
            ? currentUserAccess.tenantAccess.hubAccess[menuType]
            : currentUserAccess.entityAccess[menuType];
          const libraryAccess = access.toolBox;

          return typeof libraryAccess === "object"
            ? (libraryAccess as { root: RoleAccessEnum }).root !==
                RoleAccessEnum.Na
            : libraryAccess !== RoleAccessEnum.Na;
        }

        if (menuType === "settings" && title === "tenant") {
          const access = isHome
            ? currentUserAccess.tenantAccess.hubAccess[menuType]
            : currentUserAccess.entityAccess[menuType];
          const libraryAccess = access.profile;

          return typeof libraryAccess === "object"
            ? (libraryAccess as { root: RoleAccessEnum }).root !==
                RoleAccessEnum.Na
            : libraryAccess !== RoleAccessEnum.Na;
        }

        // Check access based on menuType
        return typeof accessMenu === "object"
          ? (accessMenu as { root: RoleAccessEnum }).root !== RoleAccessEnum.Na
          : (accessMenu as RoleAccessEnum) !== RoleAccessEnum.Na;
      };

      const finalMenu = menuItems.filter((item) => hasAccess(item.title));
      // console.log({ finalMenu });
      return finalMenu;
    },
    [currentUserAccess, isHome],
  );

  const isNotShowUserMessage = React.useMemo(() => {
    return currentLibraryAccess?.stream?.messages === RoleAccessEnum.Na;
  }, [currentLibraryAccess]);

  return (
    <UserRoleAccessContext.Provider
      value={{
        currentUserAccess,
        currentSettingAccess,
        currentSpaceAccess,
        currentLibraryAccess,
        accessibleMenu,
        isNotShowUserMessage,
        hasAccessData,
        // defaultRoleAccess: {
        //   userDefaultRoleAccess,
        //   defaultLibraryAccess,
        //   defaultSettingAccess,
        //   defaultSpaceAccess,
        // },
      }}
    >
      {children}
    </UserRoleAccessContext.Provider>
  );
};

export default UserRoleAccessProvider;

export const useUserRoleAccess = () => {
  const context = useContext(UserRoleAccessContext);
  if (context === undefined) {
    throw new Error(
      "useUserRoleAccess must be used within a UserRoleAccessProvider",
    );
  }
  return context;
};
