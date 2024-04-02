import { RoleType } from "@type/graphql";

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
    id: "Member",
    value: RoleType.Member,
  },
  {
    id: "User",
    value: RoleType.User,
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
