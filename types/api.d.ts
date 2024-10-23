import {
  GetAllMembersQuery,
  MembersQuery,
  SpaceMessageQuery,
  FilterUserQuery,
} from "@type/graphql";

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
    uId: string;
    dN: string;
    rl: string;
    tId: string;
  };
  type FilterUser = FilterUserQuery["filterUser"]["users"][number];
  type MediaDataType = any;
  type UserProfileAndEmail = any;
  type BasicMeetup = any;
  type MuteStatus = any;
  type Member = any;
  type UserProfile = any;
}

export {};
