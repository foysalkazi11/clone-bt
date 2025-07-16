import { useQuery } from "@apollo/client";
import {
  GET_ROLE_ACCESS_INFO_GLOBAL,
  GET_USER_ROLE_LIST,
} from "@graphql/user.graphql";
import {
  EntityRoleEnum,
  GetARoleAccessInput,
  GetMyAccessInfoInput,
  RoleType,
  RoleTypeForRoleManager,
} from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";
import { defaultUserAccess } from "utils/access/accessCheck";

const useGetUserRole = (getAll: boolean = false) => {
  const params = useParams();
  const { id } = useUser();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const input: GetMyAccessInfoInput = {
    meetId: isMeetup ? (params?.meetup as string) : "",
    roomId: isRoom ? (params?.room as string) : "",
    spaceId: (params?.space as string) || "home",
    tenantId: (params?.tenant as string) || "",
    userId: id,
    getAll,
  };
  const { ...data } = useQuery(GET_USER_ROLE_LIST, { variables: { input } });
  return data;
};

export default useGetUserRole;

export const useToGetUserDefaultRole = () => {
  const { tenant, space, room, meetup } = useParams();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const isHome = space ? space === "home" : true;
  const [selectedUserRole, setSelectedUserRole] = React.useState<RoleType>(
    RoleType?.User,
  );

  const entityRoleSelect = React.useMemo(() => {
    let entityRole = EntityRoleEnum.Tenant;
    if (isMeetup) {
      entityRole = EntityRoleEnum.Meet;
    } else if (isRoom) {
      entityRole = EntityRoleEnum.Room;
    } else if (!isHome) {
      entityRole = EntityRoleEnum.Room;
    } else {
      entityRole = EntityRoleEnum.Tenant;
    }
    return entityRole;
  }, [isHome, isMeetup, isRoom]);
  //@ts-ignore
  const input: GetARoleAccessInput = React.useMemo(
    () => ({
      tenantId: (tenant as string) || "",
      spaceId: (space as string) || "home",
      roomId: isRoom ? (room as string) : "",
      meetId: isMeetup ? (meetup as string) : "",
      role: selectedUserRole,
      entityType: entityRoleSelect,
    }),
    [
      entityRoleSelect,
      isMeetup,
      isRoom,
      meetup,
      room,
      selectedUserRole,
      space,
      tenant,
    ],
  );

  const { data: roleAccessInfoGlobal, refetch: roleAccessInfoGlobalRefetch } =
    useQuery(GET_ROLE_ACCESS_INFO_GLOBAL, {
      variables: {
        input,
      },
    });

  useEffect(() => {
    roleAccessInfoGlobalRefetch();
  }, [tenant, space, room, meetup, roleAccessInfoGlobalRefetch]);

  const userDefaultRoleAccess = React.useMemo(
    () => roleAccessInfoGlobal?.getARoleAccessInfoGlobal || defaultUserAccess,
    [roleAccessInfoGlobal?.getARoleAccessInfoGlobal],
  );
  const defaultLibraryAccess = React.useMemo(
    () =>
      !isHome
        ? userDefaultRoleAccess?.entityAccess?.library
        : userDefaultRoleAccess?.tenantAccess?.hubAccess?.library,
    [
      userDefaultRoleAccess?.entityAccess?.library,
      userDefaultRoleAccess?.tenantAccess?.hubAccess?.library,
      isHome,
    ],
  );

  const defaultSettingAccess = React.useMemo(
    () =>
      !isHome
        ? userDefaultRoleAccess?.entityAccess?.settings
        : userDefaultRoleAccess?.tenantAccess?.hubAccess?.settings,
    [
      userDefaultRoleAccess?.entityAccess?.settings,
      userDefaultRoleAccess?.tenantAccess?.hubAccess?.settings,
      isHome,
    ],
  );
  const defaultSpaceAccess = React.useMemo(
    () =>
      !isHome
        ? userDefaultRoleAccess?.entityAccess?.spaces
        : userDefaultRoleAccess?.tenantAccess?.hubAccess?.spaces,
    [
      userDefaultRoleAccess?.entityAccess?.spaces,
      userDefaultRoleAccess?.tenantAccess?.hubAccess?.spaces,
      isHome,
    ],
  );

  return {
    selectedUserRole,
    setSelectedUserRole,
    userDefaultRoleAccess,
    defaultLibraryAccess,
    defaultSpaceAccess,
    defaultSettingAccess,
    input,
  };
};
