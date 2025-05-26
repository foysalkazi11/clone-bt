import {
  RoleType,
  TenantRoleType,
  SpaceRoleType,
  SpaceRoomRoleType,
} from "@type/graphql";
import { ITenantUser } from "utils/server/getUser";

export const DEFAULT_USER: ITenantUser = {
  id: "",
  token: process.env.NEXT_PUBLIC_TOKEN,
  name: "",
  email: "",
  image: "",
  role: RoleType.Member,
  existInTenant: false,
  tenant: "",
};

export type UserType = {
  id: string;
  value: string;
};

export const TENANT_USER_TYPE: UserType[] = [
  {
    id: "Admin",
    value: TenantRoleType.Admin,
  },
  {
    id: "Organizer",
    value: TenantRoleType.Organizer,
  },
  {
    id: "User",
    value: TenantRoleType.User,
  },
  {
    id: "Member",
    value: TenantRoleType.Member,
  },
];

export const SPACE_USER_TYPE: UserType[] = [
  {
    id: "Participant",
    value: SpaceRoleType.Participant,
  },
  {
    id: "Guest",
    value: SpaceRoleType.Guest,
  },
  {
    id: "Guest User",
    value: SpaceRoleType.GuestUser,
  },
  {
    id: "Moderator",
    value: SpaceRoleType.Moderator,
  },
  {
    id: "Facilitator",
    value: SpaceRoleType.Facilitator,
  },
  {
    id: "Restricted",
    value: SpaceRoleType.Restricted,
  },
];

export const ROOM_USER_TYPE: UserType[] = [
  {
    id: "Participant",
    value: SpaceRoomRoleType.Participant,
  },
  {
    id: "Guest",
    value: SpaceRoomRoleType.Guest,
  },
  {
    id: "Guest User",
    value: SpaceRoomRoleType.GuestUser,
  },
  // {
  //   id: "Moderator",
  //   value: SpaceRoomRoleType.Moderator,
  // },
  {
    id: "Facilitator",
    value: SpaceRoomRoleType.Facilitator,
  },
  {
    id: "Restricted",
    value: SpaceRoomRoleType.Restricted,
  },
];
