import {
  GetAllMembersQuery,
  MembersQuery,
  SpaceMessageQuery,
  FilterUserQuery,
  DirectMessageFragment,
  MessageFragment,
} from "@type/graphql";

declare global {
  type User = MembersQuery["getAllUsers"]["users"][number];
  type Message = DirectMessageFragment & MessageFragment;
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
  type UserProfileAndEmail = any;
  // type BasicMeetup = any;
  type MuteStatus = any;
  type Member = any;
  type UserProfile = any;
  // type MediaDataType = any;
}

export {};
