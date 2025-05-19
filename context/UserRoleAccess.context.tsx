"use client";
import { AccessControlType, GetMyAccessInfoGlobalQuery } from "@type/graphql";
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

// default user access context
export const defaultUserAccess: GetMyAccessInfoGlobalQuery["getMyAccessInfoGlobal"] =
  {
    entityAccess: {
      library: {
        apps: RoleAccessEnum.Na,
        directMessages: RoleAccessEnum.Na,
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
  const user = useUser();

  const { data, refetch } = useQuery(GET_MY_ACCESS_INFO_GLOBAL, {
    variables: {
      input: {
        tenantId: (tenant as string) || "",
        spaceId: (space as string) || "",
        roomId: isRoom ? (room as string) : "",
        meetId: isMeetup ? (meetup as string) : "",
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

  return (
    <UserRoleAccessContext.Provider value={{ currentUserAccess }}>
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
