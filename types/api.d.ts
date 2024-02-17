import { GetAllMembersQuery } from "@type/graphql";

declare global {
  type User = GetAllMembersQuery["getAllMembersOfASpace"]["users"][number];
}

export {};
