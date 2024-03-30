import { GetAllMembersQuery, MembersQuery, SpaceMessageQuery, FilterUserQuery } from "@type/graphql";

declare global {
  type User = MembersQuery["getAllUsers"]["users"][number];
  type Message = SpaceMessageQuery["listMessagesForSpace"]["items"][number];
  type Profile = {
    userId: string;
    role: string;
    firstName: string;
    lastName: string;
    displayName: string;
    image: string;
    location: string;
    phoneNumber: string;
  };
  type FilterUser = FilterUserQuery["filterUser"]["users"][number];
}

export {};
