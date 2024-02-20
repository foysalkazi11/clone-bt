import { GetAllMembersQuery, MembersQuery } from "@type/graphql";

declare global {
  type User = MembersQuery["getAllUsers"]["users"][number];
}

export {};
