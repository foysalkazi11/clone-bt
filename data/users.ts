import { RoleType } from "@type/graphql";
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

export const TENANT_USER_TYPE = [
  {
    id: "Admin",
    value: RoleType.Admin,
  },
  {
    id: "Organizer",
    value: RoleType.Organizer,
  },
  {
    id: "User",
    value: RoleType.User,
  },
  {
    id: "Member",
    value: RoleType.Member,
  },
];

export const SPACE_USER_TYPE = [
  {
    id: "Participant",
    value: RoleType.Participant,
  },
  {
    id: "Guest",
    value: RoleType.Guest,
  },

  {
    id: "Moderator",
    value: RoleType.Moderator,
  },
  {
    id: "Facilitator",
    value: RoleType.Facilitator,
  },
];
export const ROOM_USER_TYPE = [
  {
    id: "Participant",
    value: RoleType.Participant,
  },
  {
    id: "Guest",
    value: RoleType.Guest,
  },
  {
    id: "Facilitator",
    value: RoleType.Facilitator,
  },
];
