import { GetAllMembersQuery, MembersQuery, SpaceMessageQuery } from "@type/graphql";

declare global {
  type User = MembersQuery["getAllUsers"]["users"][number];
  type Message = SpaceMessageQuery["listMessagesForSpace"]["items"][number];
}

export {};
