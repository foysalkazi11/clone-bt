"use client";
import {
  AccessControlType,
  GetMyAccessInfoGlobalQuery,
  LibraryAccessControlType,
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
import { useParams } from "next/navigation";
import { useQuery } from "@apollo/client";
import { GET_MY_ACCESS_INFO_GLOBAL } from "@graphql/user.graphql";
import { useUser } from "./Auth.context";
interface MenuItem {
  link: string;
  title: string;
  icon: any;
  iconSolid?: any;
  submenu?: MenuItem[];
}

type MenuType = "library" | "settings" | "spaces";

// default user access context
export const defaultUserAccess: GetMyAccessInfoGlobalQuery["getMyAccessInfoGlobal"] =
  {
    entityAccess: {
      library: {
        apps: RoleAccessEnum.Na,
        directMessages: RoleAccessEnum.Na,
        shareScreen: RoleAccessEnum.Na,
        whisper: RoleAccessEnum.Na,
        meetups: {
          call: RoleAccessEnum.Na,
          meet: RoleAccessEnum.Na,
          meetNow: RoleAccessEnum.Na,
          meeting: RoleAccessEnum.Na,
          permalink: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
        },
        participants: RoleAccessEnum.Na,
        rooms: RoleAccessEnum.Na,
        shelves: RoleAccessEnum.Na,
        stream: {
          comments: RoleAccessEnum.Na,
          content: RoleAccessEnum.Na,
          mentions: RoleAccessEnum.Na,
          messages: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          savedItems: RoleAccessEnum.Na,
        },
        toolBox: {
          board: RoleAccessEnum.Na,
          notes: RoleAccessEnum.Na,
          posts: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          tasks: RoleAccessEnum.Na,
        },
      },
      settings: {
        access: RoleAccessEnum.Na,
        dashboard: RoleAccessEnum.Na,
        market: RoleAccessEnum.Na,
        monetize: RoleAccessEnum.Na,
        participant: RoleAccessEnum.Na,
        profile: RoleAccessEnum.Na,
        root: RoleAccessEnum.Na,
        blogs: RoleAccessEnum.Na,
        spaces: RoleAccessEnum.Na,
      },
      spaces: {
        mySpace: RoleAccessEnum.Na,
        root: RoleAccessEnum.Na,
        spaceHub: RoleAccessEnum.Na,
      },
    },
    tenantAccess: {
      hubAccess: {
        library: {
          apps: RoleAccessEnum.Na,
          directMessages: RoleAccessEnum.Na,
          shareScreen: RoleAccessEnum.Na,
          whisper: RoleAccessEnum.Na,
          meetups: {
            call: RoleAccessEnum.Na,
            meet: RoleAccessEnum.Na,
            meetNow: RoleAccessEnum.Na,
            meeting: RoleAccessEnum.Na,
            permalink: RoleAccessEnum.Na,
            root: RoleAccessEnum.Na,
          },
          participants: RoleAccessEnum.Na,
          rooms: RoleAccessEnum.Na,
          shelves: RoleAccessEnum.Na,
          stream: {
            comments: RoleAccessEnum.Na,
            content: RoleAccessEnum.Na,
            mentions: RoleAccessEnum.Na,
            messages: RoleAccessEnum.Na,
            root: RoleAccessEnum.Na,
            savedItems: RoleAccessEnum.Na,
          },
          toolBox: {
            board: RoleAccessEnum.Na,
            notes: RoleAccessEnum.Na,
            posts: RoleAccessEnum.Na,
            root: RoleAccessEnum.Na,
            tasks: RoleAccessEnum.Na,
          },
        },
        settings: {
          access: RoleAccessEnum.Na,
          dashboard: RoleAccessEnum.Na,
          market: RoleAccessEnum.Na,
          monetize: RoleAccessEnum.Na,
          participant: RoleAccessEnum.Na,
          profile: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          blogs: RoleAccessEnum.Na,
          spaces: RoleAccessEnum.Na,
        },
        spaces: {
          mySpace: RoleAccessEnum.Na,
          root: RoleAccessEnum.Na,
          spaceHub: RoleAccessEnum.Na,
        },
      },
      tenantSites: RoleAccessEnum.Na,
    },
  };

interface UserRoleContextType {
  currentUserAccess: AccessControlType;
  currentLibraryAccess: LibraryAccessControlType;
  currentSettingAccess: SettingsAccessControlType;
  currentSpaceAccess: SpacesAccessControlType;
  accessibleMenu: (menuItems: MenuItem[], menuType?: MenuType) => MenuItem[];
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
  const { tenant, space, room, meetup } = useParams();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const isHome = space === "home";
  const user = useUser();

  const { data, refetch } = useQuery(GET_MY_ACCESS_INFO_GLOBAL, {
    variables: {
      input: {
        tenantId: (tenant as string) || "",
        spaceId: (space as string) || "",
        roomId: isRoom ? (room as string) : "",
        // meetId: isMeetup ? (meetup as string) : "",
        meetId: "",
        userId: user?.id || "",
      },
    },
  });

  useEffect(() => {
    refetch();
  }, [tenant, space, room, meetup, refetch]);

  const currentUserAccess = React.useMemo(
    () => data?.getMyAccessInfoGlobal || defaultUserAccess,
    [data?.getMyAccessInfoGlobal],
  );

  const currentLibraryAccess = React.useMemo(
    () =>
      !isHome
        ? currentUserAccess?.entityAccess?.library
        : currentUserAccess?.tenantAccess?.hubAccess?.library,
    [
      currentUserAccess?.entityAccess?.library,
      currentUserAccess?.tenantAccess?.hubAccess?.library,
      isHome,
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
      console.log({ currentUserAccess });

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

        // Check access based on menuType
        return typeof accessMenu === "object"
          ? (accessMenu as { root: RoleAccessEnum }).root !== RoleAccessEnum.Na
          : (accessMenu as RoleAccessEnum) !== RoleAccessEnum.Na;
      };

      const finalMenu = menuItems.filter((item) => hasAccess(item.title));
      console.log({ finalMenu });
      return finalMenu;
    },
    [currentUserAccess, isHome],
  );

  return (
    <UserRoleAccessContext.Provider
      value={{
        currentUserAccess,
        currentSettingAccess,
        currentSpaceAccess,
        currentLibraryAccess,
        accessibleMenu,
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
