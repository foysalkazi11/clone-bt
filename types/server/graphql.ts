/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  /** The `AWSDateTime` scalar type provided by AWS AppSync, represents a valid ***extended*** [ISO 8601 DateTime](https://en.wikipedia.org/wiki/ISO_8601#Combined_date_and_time_representations) string. In other words, this scalar type accepts datetime strings of the form `YYYY-MM-DDThh:mm:ss.SSSZ`.  The scalar can also accept "negative years" of the form `-YYYY` which correspond to years before `0000`. For example, "**-2017-01-01T00:00Z**" and "**-9999-01-01T00:00Z**" are both valid datetime strings.  The field after the two digit seconds field is a nanoseconds field. It can accept between 1 and 9 digits. So, for example, "**1970-01-01T12:00:00.2Z**", "**1970-01-01T12:00:00.277Z**" and "**1970-01-01T12:00:00.123456789Z**" are all valid datetime strings.  The seconds and nanoseconds fields are optional (the seconds field must be specified if the nanoseconds field is to be used).  The [time zone offset](https://en.wikipedia.org/wiki/ISO_8601#Time_zone_designators) is compulsory for this scalar. The time zone offset must either be `Z` (representing the UTC time zone) or be in the format `±hh:mm:ss`. The seconds field in the timezone offset will be considered valid even though it is not part of the ISO 8601 standard. */
  AWSDateTime: { input: any; output: any };
};

export type AcceptRequestAccessInput = {
  mediaId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  shelfId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type AcceptTenantInviteInput = {
  email: Scalars["String"]["input"];
  inviteId: Scalars["String"]["input"];
  tenantId: Scalars["String"]["input"];
};

export enum AccessStatus {
  /**  JOIN */
  Accepted = "ACCEPTED",
  Joined = "JOINED",
  Pending = "PENDING",
  Rejected = "REJECTED",
}

export enum AccessToType {
  All = "ALL",
  MembersOnly = "MEMBERS_ONLY",
  Private = "PRIVATE",
  UsersOnly = "USERS_ONLY",
}

export type AddEmojiInput = {
  emoji: Scalars["String"]["input"];
  emojiCode: Scalars["String"]["input"];
  image: Scalars["String"]["input"];
  messageId: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  skinTone: Scalars["String"]["input"];
  space: Scalars["String"]["input"];
};

export type AddMediaRatingInput = {
  isBlogRating?: InputMaybe<Scalars["Boolean"]["input"]>;
  mediaId: Scalars["String"]["input"];
  rating: Scalars["Float"]["input"];
};

export type AddNewBlogToSpaceArchiveInput = {
  archiveId: Scalars["String"]["input"];
  roomSlug?: InputMaybe<Scalars["String"]["input"]>;
  spaceBlogId: Scalars["String"]["input"];
  spaceId: Scalars["String"]["input"];
};

export type AddNewMemberToASpaceInput = {
  memberInfo: FacilitatorInput;
  spaceId: Scalars["String"]["input"];
};

export type AddNewMemberToASpaceRoomInput = {
  memberInfo: FacilitatorInput;
  spaceId: Scalars["String"]["input"];
  spaceRoomId: Scalars["String"]["input"];
};

export type AddOrRemoveBlogsToASpaceArchiveInput = {
  archiveId: Scalars["String"]["input"];
  files?: InputMaybe<Array<MediaFileInput>>;
  spaceBlogIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type AddOrRemoveItemsOnAGroupInput = {
  addItems?: InputMaybe<Array<Scalars["String"]["input"]>>;
  removeItems?: InputMaybe<Array<Scalars["String"]["input"]>>;
  slugs: Array<Scalars["String"]["input"]>;
};

export type AddToFavoriteListInput = {
  doAdd?: InputMaybe<Scalars["Boolean"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type AdminChatReferenceContext = {
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type AdminMessageFilter = {
  context?: InputMaybe<AdminChatReferenceContext>;
  inviteCategory?: InputMaybe<InviteCategoryEnum>;
  inviteIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  inviteRole?: InputMaybe<Array<RoleType>>;
  inviteSentDate?: InputMaybe<JoinDateFilterObject>;
  searchText?: InputMaybe<Scalars["String"]["input"]>;
  status?: InputMaybe<Array<InviteStatusType>>;
  statusUpdateDate?: InputMaybe<JoinDateFilterObject>;
};

export type ApplicationContextSettingInput = {
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type ApplicationEditData = {
  authentication_url?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  isAuthenticated?: InputMaybe<Scalars["Boolean"]["input"]>;
  isInstalled?: InputMaybe<Scalars["Boolean"]["input"]>;
  isTurnedOn?: InputMaybe<Scalars["Boolean"]["input"]>;
  logo?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  redirect_url?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  version?: InputMaybe<Scalars["String"]["input"]>;
};

export type ApplicationSettingForUser = {
  authentication_url?: InputMaybe<Scalars["String"]["input"]>;
  installedAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  isAuthenticated?: InputMaybe<Scalars["Boolean"]["input"]>;
  isInstalled?: InputMaybe<Scalars["Boolean"]["input"]>;
  isTurnedOn?: InputMaybe<Scalars["Boolean"]["input"]>;
  redirect_url?: InputMaybe<Scalars["String"]["input"]>;
};

export type ApplicationSettingInput = {
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  filterOnlyActiveOnes?: InputMaybe<Scalars["Boolean"]["input"]>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type AudioMetaDataInput = {
  album?: InputMaybe<Scalars["String"]["input"]>;
  artist?: InputMaybe<Scalars["String"]["input"]>;
  codecInformation?: InputMaybe<Scalars["String"]["input"]>;
  /**   Duration might be stored as a string (e.g., "03:45"). */
  dimensions?: InputMaybe<DimensionInput>;
  /**   Track number is typically an integer. */
  duration?: InputMaybe<Scalars["String"]["input"]>;
  genre?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  /**   Year should be an integer (e.g., 2023). */
  trackNumber?: InputMaybe<Scalars["Int"]["input"]>;
  year?: InputMaybe<Scalars["Int"]["input"]>;
};

export type AudioMetaDataInputSubscription = {
  album?: InputMaybe<Scalars["String"]["input"]>;
  artist?: InputMaybe<Scalars["String"]["input"]>;
  codecInformation?: InputMaybe<Scalars["String"]["input"]>;
  /**   Duration might be stored as a string (e.g., "03:45"). */
  dimensions?: InputMaybe<DimensionInputSubscription>;
  /**   Track number is typically an integer. */
  duration?: InputMaybe<Scalars["String"]["input"]>;
  genre?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  /**   Year should be an integer (e.g., 2023). */
  trackNumber?: InputMaybe<Scalars["Int"]["input"]>;
  year?: InputMaybe<Scalars["Int"]["input"]>;
};

export type BasicMediaDataInputSubscription = {
  _id: Scalars["ID"]["input"];
  name: Scalars["String"]["input"];
};

export type BasicMeetupInputSubscription = {
  _id?: InputMaybe<Scalars["ID"]["input"]>;
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  meetNowEndTime?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  meetStatus?: InputMaybe<MeetStatusEnum>;
  meetUsersType?: InputMaybe<MeetUsersTypeEnum>;
  meetupType?: InputMaybe<MeetupTypeEnum>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  participants?: InputMaybe<Array<MemberInputSubscription>>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
};

export type BasicRoomInput = {
  _id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
};

export type BasicRoomInputSubscription = {
  _id?: InputMaybe<Scalars["ID"]["input"]>;
  name: Scalars["String"]["input"];
  slug: Scalars["String"]["input"];
};

export type BasicSpaceArchiveInputSubscription = {
  _id: Scalars["ID"]["input"];
  archiveName: Scalars["String"]["input"];
};

export type BasicSpaceBlogInputSubscription = {
  _id: Scalars["ID"]["input"];
  slug: Scalars["String"]["input"];
  title: Scalars["String"]["input"];
};

export type BasicSpaceInput = {
  _id?: InputMaybe<Scalars["ID"]["input"]>;
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceType?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
};

export type BasicSpaceInputSubscription = {
  _id: Scalars["ID"]["input"];
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  slug: Scalars["String"]["input"];
  spaceType: Scalars["String"]["input"];
  updatedAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
};

export type BetweenObjet = {
  from: Scalars["String"]["input"];
  to: Scalars["String"]["input"];
};

export type ChatDataInput = {
  _id?: InputMaybe<Scalars["String"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  chatInfo?: InputMaybe<ChatInfoInput>;
  content?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  emojis?: InputMaybe<Array<EmojiInput>>;
  mentions?: InputMaybe<Array<Scalars["String"]["input"]>>;
  plainContent?: InputMaybe<Scalars["String"]["input"]>;
  /**   adminSenderInfo: UserProfileInput */
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  receiverInfo?: InputMaybe<UserProfileInput>;
  senderId?: InputMaybe<Scalars["String"]["input"]>;
  senderInfo?: InputMaybe<UserProfileInput>;
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum ChatHistoryEnum {
  All = "ALL",
  None = "NONE",
  Today = "TODAY",
}

export type ChatInfoInput = {
  _id: Scalars["ID"]["input"];
  altName?: InputMaybe<Scalars["String"]["input"]>;
  chatLogo?: InputMaybe<Scalars["String"]["input"]>;
  chatType?: InputMaybe<ChatTypeEnum>;
  chatUserName?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  userList?: InputMaybe<Array<UserProfileInput>>;
};

export enum ChatTypeEnum {
  Dm = "DM",
  Group = "GROUP",
}

export type ChatUserProfileInput = {
  _id: Scalars["ID"]["input"];
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  displayName: Scalars["String"]["input"];
  email?: InputMaybe<Scalars["String"]["input"]>;
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
  location?: InputMaybe<Scalars["String"]["input"]>;
  phoneNumber?: InputMaybe<Scalars["String"]["input"]>;
  role?: InputMaybe<RoleType>;
  timeZone?: InputMaybe<Scalars["String"]["input"]>;
};

export type ChatUsersQueryInput = {
  adminContextId?: InputMaybe<Scalars["String"]["input"]>;
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  notSeenOnly?: InputMaybe<Scalars["Boolean"]["input"]>;
  remainingUsers?: InputMaybe<Array<Scalars["String"]["input"]>>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type CheckAuthExamPleInput = {
  acceptedSpaceRole: SpaceRoleType;
  acceptedTenantRole: TenantRoleType;
  spaceId: Scalars["String"]["input"];
};

export type CheckUserExistenceInput = {
  email: Scalars["String"]["input"];
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum ColorMoodEnum {
  Dark = "DARK",
  Light = "LIGHT",
}

export type CreateEditChatInfo = {
  altName?: InputMaybe<Scalars["String"]["input"]>;
  chatLogo?: InputMaybe<Scalars["String"]["input"]>;
  chatUserName?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateEditGroup = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  dynamicFilter?: InputMaybe<DynamicFilterInput>;
  groupName?: InputMaybe<Scalars["String"]["input"]>;
  items?: InputMaybe<Array<InputMaybe<Scalars["String"]["input"]>>>;
  liveFilters?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type CreateEditHubSettingInput = {
  embeddedCode: Scalars["String"]["input"];
  enablingAddingMembers: Scalars["Boolean"]["input"];
  link: Scalars["String"]["input"];
  participantAccess: ParticipantAccessInput;
  profileVisibility: ProfileVisibilityInput;
  spaceAccess: SpaceAccessEnum;
};

export type CreateEditMediaFileInput = {
  access?: InputMaybe<SpaceAccessEnum>;
  customThumbnail?: InputMaybe<Scalars["String"]["input"]>;
  /**  1 */
  description?: InputMaybe<Scalars["String"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  pricing?: InputMaybe<MediaPricingInput>;
  tags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  users?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type CreateEditMeetStreamInput = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  isScheduleMeetup?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetNowEndTime?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  meetStatus?: InputMaybe<MeetStatusEnum>;
  meetUsersType?: InputMaybe<MeetUsersTypeEnum>;
  meetupType?: InputMaybe<MeetupTypeEnum>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  participants?: InputMaybe<Array<Scalars["String"]["input"]>>;
  scheduleMeetMembers?: InputMaybe<Array<ScheduleMessageMemberInput>>;
  scheduleMessageSetting?: InputMaybe<ScheduleMessageSettingInput>;
  users?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type CreateEditMeetup = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  isScheduleMeetup?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetStatus?: InputMaybe<MeetStatusEnum>;
  meetupDateString?: InputMaybe<Scalars["String"]["input"]>;
  meetupDuration?: InputMaybe<Scalars["Float"]["input"]>;
  meetupTime?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  recording?: InputMaybe<Recording>;
  scheduleMessageSetting?: InputMaybe<ScheduleMessageSettingInput>;
};

export type CreateEditSpace = {
  createdAtStringType?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *   accessTo: AccessToType
   *  participantsSettings: ParticipantsSettingsInput
   *  streamSettings: StreamSettingsInput
   *  requestAccess: Boolean
   *  isPrivate: Boolean
   *  spaceAccess: SpaceAccessEnum
   *  enablingAddingMembers: Boolean
   */
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *   isEnabledJoin: Boolean
   *  isPublishedToDiscovery: Boolean
   */
  duration?: InputMaybe<Scalars["Float"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  meetupSolutions?: InputMaybe<MeetupSolutionsInput>;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceImage?: InputMaybe<ImageInput>;
  spaceType?: InputMaybe<SpaceType>;
  tickets?: InputMaybe<Array<EventTicket>>;
  userIds?: InputMaybe<Array<InviteUserWhileCreatingSpaceInput>>;
};

export type CreateEditSpaceArchive = {
  access?: InputMaybe<SpaceAccessEnum>;
  archiveName?: InputMaybe<Scalars["String"]["input"]>;
  archiveSlug?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  embeddedCode?: InputMaybe<Scalars["String"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["String"]["input"]>;
  files?: InputMaybe<Array<Scalars["String"]["input"]>>;
  groupIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  icon?: InputMaybe<Scalars["String"]["input"]>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  removeUsers?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  spaceBlogs?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  users?: InputMaybe<Array<Scalars["ID"]["input"]>>;
};

export type CreateEditSpaceBlog = {
  body?: InputMaybe<Scalars["String"]["input"]>;
  category?: InputMaybe<Scalars["String"]["input"]>;
  coverImage?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  images?: InputMaybe<Array<Scalars["String"]["input"]>>;
  isPublished?: InputMaybe<Scalars["Boolean"]["input"]>;
  keywords?: InputMaybe<Array<Scalars["String"]["input"]>>;
  mediaLength?: InputMaybe<Scalars["Float"]["input"]>;
  mediaUrl?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  type?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateEditSpaceEvent = {
  createdAtStringType?: InputMaybe<Scalars["String"]["input"]>;
  createdBy?: InputMaybe<Scalars["ID"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  duration?: InputMaybe<Scalars["Float"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
  tickets?: InputMaybe<Array<EventTicket>>;
};

export type CreateEditSpaceRoom = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *   isEnabledJoin: Boolean
   *  isPublishedToDiscovery: Boolean
   *  accessTo: AccessToType
   *  participantsSettings: ParticipantsSettingsInput
   *  streamSettings: StreamSettingsInput
   *  requestAccess: Boolean
   *  isPrivate: Boolean
   *  roomAccess: SpaceAccessEnum
   *  enablingAddingMembers: Boolean
   */
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  meetupSolutions?: InputMaybe<MeetupSolutionsInput>;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  roomImage?: InputMaybe<ImageInput>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  userIds?: InputMaybe<Array<InviteUserWhileCreatingSpaceInput>>;
};

export type CreateEditTenant = {
  banner?: InputMaybe<Scalars["String"]["input"]>;
  colorMood?: InputMaybe<ColorMoodEnum>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  hubCover?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  logo?: InputMaybe<Scalars["String"]["input"]>;
  primaryColor?: InputMaybe<Scalars["String"]["input"]>;
  replyToEmail?: InputMaybe<Scalars["String"]["input"]>;
  secondaryColor?: InputMaybe<Scalars["String"]["input"]>;
  tenantAddress?: InputMaybe<Scalars["String"]["input"]>;
  tenantName?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateEditUser = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  displayName?: InputMaybe<Scalars["String"]["input"]>;
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
  location?: InputMaybe<Scalars["String"]["input"]>;
  phoneNumber?: InputMaybe<Scalars["String"]["input"]>;
  roleData?: InputMaybe<RoleType>;
  timeZone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateMeetInviteInput = {
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  scheduleMeetMembers: Array<ScheduleMessageMemberInput>;
};

export type CreateNewChatInput = {
  chatHistory: ChatHistoryEnum;
  chatUserName?: InputMaybe<Scalars["String"]["input"]>;
  previousChatId?: InputMaybe<Scalars["String"]["input"]>;
  userIds: Array<Scalars["String"]["input"]>;
};

export type CreateNewMeetupInput = {
  createdBy?: InputMaybe<Scalars["ID"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  meetStatus?: InputMaybe<MeetStatusEnum>;
  meetupDate?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  meetupDateString: Scalars["String"]["input"];
  meetupDuration?: InputMaybe<Scalars["Float"]["input"]>;
  meetupTime?: InputMaybe<Scalars["String"]["input"]>;
  meetupType: MeetupTypeEnum;
  name: Scalars["String"]["input"];
  recording?: InputMaybe<Recording>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["ID"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
  tenantId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type CreateNewSpace = {
  createdAtStringType?: InputMaybe<Scalars["String"]["input"]>;
  /**   isEnabledJoin: Boolean */
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  /**   enablingAddingMembers: Boolean */
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *   isPublishedToDiscovery: Boolean
   *  requestAccess: Boolean
   *  isPrivate: Boolean
   */
  duration?: InputMaybe<Scalars["Float"]["input"]>;
  /**
   *   accessTo: AccessToType
   *  participantsSettings: ParticipantsSettingsInput
   *  streamSettings: StreamSettingsInput
   *  spaceAccess: SpaceAccessEnum
   */
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  meetupSolutions: MeetupSolutionsInput;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name: Scalars["String"]["input"];
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceImage?: InputMaybe<ImageInput>;
  spaceType: SpaceType;
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  tickets?: InputMaybe<Array<EventTicket>>;
  userIds?: InputMaybe<Array<InviteUserWhileCreatingSpaceInput>>;
};

export type CreateNewSpaceArchive = {
  access?: InputMaybe<SpaceAccessEnum>;
  /**  note */
  archiveName: Scalars["String"]["input"];
  archiveSlug?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  embeddedCode?: InputMaybe<Scalars["String"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["String"]["input"]>;
  files?: InputMaybe<Array<Scalars["String"]["input"]>>;
  groupIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  icon?: InputMaybe<Scalars["String"]["input"]>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["ID"]["input"]>;
  roomSlug?: InputMaybe<Scalars["String"]["input"]>;
  spaceBlogs?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
  spaceSlug: Scalars["String"]["input"];
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  users?: InputMaybe<Array<Scalars["ID"]["input"]>>;
};

export type CreateNewSpaceBlog = {
  /**  note */
  archiveId?: InputMaybe<Scalars["ID"]["input"]>;
  body?: InputMaybe<Scalars["String"]["input"]>;
  category?: InputMaybe<Scalars["String"]["input"]>;
  coverImage?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  images?: InputMaybe<Array<Scalars["String"]["input"]>>;
  isPublished?: InputMaybe<Scalars["Boolean"]["input"]>;
  keywords?: InputMaybe<Array<Scalars["String"]["input"]>>;
  mediaLength?: InputMaybe<Scalars["Float"]["input"]>;
  mediaUrl?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["ID"]["input"]>;
  roomSlug?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
  spaceSlug: Scalars["String"]["input"];
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  title: Scalars["String"]["input"];
  type?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateNewSpaceRoom = {
  /**   isEnabledJoin: Boolean */
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  /**   enablingAddingMembers: Boolean */
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  duration?: InputMaybe<Scalars["Float"]["input"]>;
  /**
   *   accessTo: AccessToType
   *  participantsSettings: ParticipantsSettingsInput
   *  streamSettings: StreamSettingsInput
   *  roomAccess: SpaceAccessEnum
   */
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  /**
   *   isPublishedToDiscovery: Boolean
   *  requestAccess: Boolean
   */
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetupSolutions: MeetupSolutionsInput;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name: Scalars["String"]["input"];
  roomImage?: InputMaybe<ImageInput>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  spaceSlug: Scalars["String"]["input"];
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  userIds?: InputMaybe<Array<InviteUserWhileCreatingSpaceInput>>;
};

export type CreateNewTenantInput = {
  appClientId?: InputMaybe<Scalars["String"]["input"]>;
  banner?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  displayName?: InputMaybe<Scalars["String"]["input"]>;
  gqlHostURI?: InputMaybe<Scalars["String"]["input"]>;
  hubCover?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  logo?: InputMaybe<Scalars["String"]["input"]>;
  primaryColor?: InputMaybe<Scalars["String"]["input"]>;
  replyToEmail?: InputMaybe<Scalars["String"]["input"]>;
  secondaryColor?: InputMaybe<Scalars["String"]["input"]>;
  tenantAddress?: InputMaybe<Scalars["String"]["input"]>;
  tenantEmail: Scalars["String"]["input"];
  tenantId: Scalars["String"]["input"];
  tenantName?: InputMaybe<Scalars["String"]["input"]>;
  tenantPackage?: InputMaybe<Scalars["String"]["input"]>;
  userPoolId?: InputMaybe<Scalars["String"]["input"]>;
};

export type CreateNewTenantUserInput = {
  tenantId: Scalars["String"]["input"];
};

export type CreateUserChatInput = {
  chatUserName?: InputMaybe<Scalars["String"]["input"]>;
  userIds: Array<Scalars["ID"]["input"]>;
};

export type CreateUserInput = {
  displayName?: InputMaybe<Scalars["String"]["input"]>;
  email: Scalars["String"]["input"];
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
  tenantId: Scalars["String"]["input"];
};

export type CreateUserReferenceInput = {
  roleType: RoleType;
};

export type DeleteSpaceArchiveInput = {
  archiveId: Scalars["String"]["input"];
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type DimensionInput = {
  /**   Width and height should be numerical (e.g., 1920.0, 1080.0). */
  height?: InputMaybe<Scalars["Float"]["input"]>;
  width?: InputMaybe<Scalars["Float"]["input"]>;
};

export type DimensionInputSubscription = {
  /**   Width and height should be numerical (e.g., 1920.0, 1080.0). */
  height?: InputMaybe<Scalars["Float"]["input"]>;
  width?: InputMaybe<Scalars["Float"]["input"]>;
};

export type DynamicFilterInput = {
  dynamicFilterClient: Scalars["String"]["input"];
  dynamicFilterServer: Scalars["String"]["input"];
};

export type DynamicFilterInputSubscription = {
  dynamicFilterClient: Scalars["String"]["input"];
  dynamicFilterServer: Scalars["String"]["input"];
};

export type EditAHubSettingInput = {
  createEditHubSetting: CreateEditHubSettingInput;
  editId: Scalars["ID"]["input"];
};

export type EditAStreamControlSetting = {
  settings: StreamControlSettingInput;
  spaceId: Scalars["String"]["input"];
};

export type EditApplicationSetting = {
  appSettingId: Scalars["String"]["input"];
  data: ApplicationSettingForUser;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type EditChatInfoInput = {
  chatId: Scalars["String"]["input"];
  editableObject: CreateEditChatInfo;
};

export type EditGroup = {
  editableObject: CreateEditGroup;
  slug: Scalars["String"]["input"];
};

export type EditMediaFileInput = {
  editId: Scalars["String"]["input"];
  editableObject: CreateEditMediaFileInput;
};

export type EditMeetStreamInput = {
  createEditMeetStream: CreateEditMeetStreamInput;
  editId: Scalars["ID"]["input"];
};

export type EditMeetup = {
  editableObject: CreateEditMeetup;
  slug: Scalars["String"]["input"];
};

export type EditMessageInput = {
  _id: Scalars["String"]["input"];
  content: Scalars["String"]["input"];
  files?: InputMaybe<Array<MediaFileInput>>;
  /**   images: [ImageInput] */
  linkUrls?: InputMaybe<Array<Scalars["String"]["input"]>>;
  mentions?: InputMaybe<Array<Scalars["String"]["input"]>>;
  plainContent?: InputMaybe<Scalars["String"]["input"]>;
};

export type EditSpace = {
  editId: Scalars["String"]["input"];
  editableObject: CreateEditSpace;
};

export type EditSpaceArchive = {
  archiveId: Scalars["ID"]["input"];
  editableObject: CreateEditSpaceArchive;
};

export type EditSpaceArchiveNameOrIconInput = {
  access?: InputMaybe<SpaceAccessEnum>;
  archiveId: Scalars["String"]["input"];
  archiveName?: InputMaybe<Scalars["String"]["input"]>;
  archiveSlug?: InputMaybe<Scalars["String"]["input"]>;
  embeddedCode?: InputMaybe<Scalars["String"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["String"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  icon?: InputMaybe<Scalars["String"]["input"]>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  removeUsers?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  spaceId: Scalars["String"]["input"];
  users?: InputMaybe<Array<Scalars["ID"]["input"]>>;
};

export type EditSpaceBlog = {
  archiveId?: InputMaybe<Scalars["String"]["input"]>;
  editId: Scalars["String"]["input"];
  editableObject: CreateEditSpaceBlog;
  roomSlug?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type EditSpaceEvent = {
  editId: Scalars["String"]["input"];
  editableObject: CreateEditSpaceEvent;
};

export type EditSpaceRoom = {
  editId: Scalars["String"]["input"];
  editableObject: CreateEditSpaceRoom;
  spaceId: Scalars["String"]["input"];
};

export type EditTenant = {
  editId: Scalars["String"]["input"];
  editableObject: CreateEditTenant;
};

export type EditUser = {
  editId?: InputMaybe<Scalars["ID"]["input"]>;
  editUserLevel?: InputMaybe<InviteType>;
  editableObject: CreateEditUser;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type EmojiInput = {
  emoji: Scalars["String"]["input"];
  emojiCode: Scalars["String"]["input"];
  emojiCount?: InputMaybe<Scalars["Float"]["input"]>;
  image: Scalars["String"]["input"];
  name: Scalars["String"]["input"];
  skinTone: Scalars["String"]["input"];
  userList?: InputMaybe<Array<EmojiUserListInput>>;
};

export type EmojiUserListInput = {
  /**   Assuming 'Member' is represented by an ID */
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  userId: Scalars["ID"]["input"];
};

export enum EntityEnum {
  Meet = "MEET",
  Room = "ROOM",
  Space = "SPACE",
}

export type EventTicket = {
  meetups?: InputMaybe<Array<Scalars["String"]["input"]>>;
  name: Scalars["String"]["input"];
  price?: InputMaybe<Scalars["Float"]["input"]>;
  quantity?: InputMaybe<Scalars["Float"]["input"]>;
  rooms?: InputMaybe<Array<Scalars["ID"]["input"]>>;
};

export type FacilitatorInput = {
  email?: InputMaybe<Scalars["String"]["input"]>;
  hasAccepted?: InputMaybe<Scalars["Boolean"]["input"]>;
  invitedBy?: InputMaybe<Scalars["ID"]["input"]>;
  message?: InputMaybe<Scalars["String"]["input"]>;
  roleType: SpaceRoleType;
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
  userId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type FileBundleFilter = {
  /**   sortBy: FileBundleSortEnum */
  fileType?: InputMaybe<Scalars["String"]["input"]>;
  mediaType?: InputMaybe<MediaTypeEnum>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  tags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum FileBundleSortEnum {
  Ascending = "ASCENDING",
  Descending = "DESCENDING",
  NewFirst = "NEW_FIRST",
  OldFirst = "OLD_FIRST",
}

export type FileInput = {
  downloadUrl?: InputMaybe<Scalars["String"]["input"]>;
  image: Scalars["String"]["input"];
  name?: InputMaybe<Scalars["String"]["input"]>;
  thumbnail?: InputMaybe<Scalars["String"]["input"]>;
  type: Scalars["String"]["input"];
  url: Scalars["String"]["input"];
};

export type FileMetaDataInput = {
  author?: InputMaybe<Scalars["String"]["input"]>;
  comments?: InputMaybe<Array<Scalars["String"]["input"]>>;
  /**   Keywords are a list of strings. */
  creationDate?: InputMaybe<Scalars["String"]["input"]>;
  keywords?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lastModifiedBy?: InputMaybe<Scalars["String"]["input"]>;
  /**   Dates can be stored as strings, typically in ISO 8601 format. */
  modificationDate?: InputMaybe<Scalars["String"]["input"]>;
  pdfVersion?: InputMaybe<Scalars["String"]["input"]>;
  producer?: InputMaybe<Scalars["String"]["input"]>;
  /**   Comments are a list of strings. */
  revisionNumber?: InputMaybe<Scalars["Int"]["input"]>;
  subject?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
};

export type FileMetaDataInputSubscription = {
  author?: InputMaybe<Scalars["String"]["input"]>;
  comments?: InputMaybe<Array<Scalars["String"]["input"]>>;
  /**   Keywords are a list of strings. */
  creationDate?: InputMaybe<Scalars["String"]["input"]>;
  keywords?: InputMaybe<Array<Scalars["String"]["input"]>>;
  lastModifiedBy?: InputMaybe<Scalars["String"]["input"]>;
  /**   Dates can be stored as strings, typically in ISO 8601 format. */
  modificationDate?: InputMaybe<Scalars["String"]["input"]>;
  pdfVersion?: InputMaybe<Scalars["String"]["input"]>;
  producer?: InputMaybe<Scalars["String"]["input"]>;
  /**   Comments are a list of strings. */
  revisionNumber?: InputMaybe<Scalars["Int"]["input"]>;
  subject?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
};

export type FilterInviteInput = {
  inviteRole?: InputMaybe<Array<RoleType>>;
  inviteSentDate?: InputMaybe<JoinDateFilterObject>;
  order?: InputMaybe<ModelSortDirection>;
  searchText?: InputMaybe<Scalars["String"]["input"]>;
  status?: InputMaybe<Array<InviteStatusType>>;
};

export enum FlowEnum {
  AllThreads = "ALL_THREADS",
  MentionMe = "MENTION_ME",
  MyThreads = "MY_THREADS",
  None = "NONE",
  RepliedTo = "REPLIED_TO",
}

export type GetASpaceBlogById = {
  roomSlug?: InputMaybe<Scalars["String"]["input"]>;
  spaceBlogId: Scalars["String"]["input"];
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type GetAllGroupsForASpaceInput = {
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["ID"]["input"];
};

export type GetAllMediaDataByArchiveId = {
  archiveId: Scalars["String"]["input"];
  filter?: InputMaybe<FileBundleFilter>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
};

export type GetAllMeetupsForASpaceInput = {
  currentDate: Scalars["String"]["input"];
  currentTime?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type GetAllMembersOfAContent = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  mediaId?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
};

export type GetAllMembersOfASpaceInput = {
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  filter?: InputMaybe<FileBundleFilter>;
  forFacilitators?: InputMaybe<Scalars["Boolean"]["input"]>;
  getAll?: InputMaybe<Scalars["Boolean"]["input"]>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  spaceId: Scalars["String"]["input"];
};

export type GetAllSpaceBlogInput = {
  filter?: InputMaybe<FileBundleFilter>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  roomSlug?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  spaceId: Scalars["String"]["input"];
};

export type GetAllSpaceRoomInput = {
  filter?: InputMaybe<FileBundleFilter>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  spaceId: Scalars["String"]["input"];
};

export type GetApplicationSettingIdInput = {
  appId: Scalars["String"]["input"];
  context: ApplicationContextSettingInput;
};

export type GetBreadCrumbInput = {
  bRoom?: InputMaybe<Scalars["ID"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  meetUp?: InputMaybe<Scalars["ID"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type GetInviteInfoInput = {
  filterInvite?: InputMaybe<FilterInviteInput>;
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type GetMeetInfoByCode = {
  code: Scalars["String"]["input"];
  email?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type GetMeetUpsInput = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
  meetFilter?: InputMaybe<MeetFilterInput>;
  page?: InputMaybe<Scalars["Int"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type GetSpaceInput = {
  /**  done */
  joinDate?: InputMaybe<JoinDateFilterObject>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  searchText?: InputMaybe<Scalars["String"]["input"]>;
  spaceTypes?: InputMaybe<Array<SpaceType>>;
};

export type GetSpaceInviteInput = {
  filterInvite?: InputMaybe<FilterInviteInput>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type GetSpaceRoomByIdInput = {
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  spaceRoomId: Scalars["String"]["input"];
};

export type GetTenantInviteInfoInput = {
  all?: InputMaybe<Scalars["Boolean"]["input"]>;
  filterInvite?: InputMaybe<FilterInviteInput>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
};

export type GpsLocationInput = {
  accuracy?: InputMaybe<Scalars["Float"]["input"]>;
  altitude?: InputMaybe<Scalars["Float"]["input"]>;
  altitudeAccuracy?: InputMaybe<Scalars["Float"]["input"]>;
  heading?: InputMaybe<Scalars["Float"]["input"]>;
  latitude?: InputMaybe<Scalars["Float"]["input"]>;
  /**   Latitude, longitude, and other GPS data should be numerical. */
  longitude?: InputMaybe<Scalars["Float"]["input"]>;
  speed?: InputMaybe<Scalars["Float"]["input"]>;
};

export type GpsLocationInputSubscription = {
  accuracy?: InputMaybe<Scalars["Float"]["input"]>;
  altitude?: InputMaybe<Scalars["Float"]["input"]>;
  altitudeAccuracy?: InputMaybe<Scalars["Float"]["input"]>;
  heading?: InputMaybe<Scalars["Float"]["input"]>;
  latitude?: InputMaybe<Scalars["Float"]["input"]>;
  /**   Latitude, longitude, and other GPS data should be numerical. */
  longitude?: InputMaybe<Scalars["Float"]["input"]>;
  speed?: InputMaybe<Scalars["Float"]["input"]>;
};

export type GroupInput = {
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  dynamicFilter?: InputMaybe<DynamicFilterInput>;
  groupName: Scalars["String"]["input"];
  itemCount?: InputMaybe<Scalars["Float"]["input"]>;
  items?: InputMaybe<Array<InputMaybe<Scalars["String"]["input"]>>>;
  liveFilters?: InputMaybe<Scalars["Boolean"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
};

export type GroupInputSubscription = {
  _id: Scalars["ID"]["input"];
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  createdBy?: InputMaybe<MemberInputSubscription>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  dynamicFilter?: InputMaybe<DynamicFilterInputSubscription>;
  groupName: Scalars["String"]["input"];
  itemCount?: InputMaybe<Scalars["Float"]["input"]>;
  items: Array<Scalars["String"]["input"]>;
  liveFilters?: InputMaybe<Scalars["Boolean"]["input"]>;
  slug: Scalars["String"]["input"];
  spaceId?: InputMaybe<BasicSpaceInputSubscription>;
  updatedAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
};

export type GroupItemsInput = {
  slug: Scalars["String"]["input"];
};

export enum GroupType {
  Space = "SPACE",
  User = "USER",
}

export type ImageInput = {
  _id?: InputMaybe<Scalars["String"]["input"]>;
  imageHash?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  thumbnail?: InputMaybe<Scalars["String"]["input"]>;
  url?: InputMaybe<Scalars["String"]["input"]>;
};

export type ImageMetaDataInput = {
  cameraModel?: InputMaybe<Scalars["String"]["input"]>;
  creationDate?: InputMaybe<Scalars["String"]["input"]>;
  dimensions?: InputMaybe<DimensionInput>;
  /**   Dates can be stored as strings, typically in ISO 8601 format. */
  gpsLocation?: InputMaybe<GpsLocationInput>;
  orientation?: InputMaybe<Scalars["String"]["input"]>;
};

export type ImageMetaDataInputSubscription = {
  cameraModel?: InputMaybe<Scalars["String"]["input"]>;
  /**   Changed from "camera_model" to "cameraModel" for consistent camelCase. */
  creationDate?: InputMaybe<Scalars["String"]["input"]>;
  dimensions?: InputMaybe<DimensionInputSubscription>;
  /**   Changed from "creation_date" to "creationDate". */
  gpsLocation?: InputMaybe<GpsLocationInputSubscription>;
  orientation?: InputMaybe<Scalars["String"]["input"]>;
};

export type InviteInput = {
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  displayName?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  inviteType: InviteType;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
  message?: InputMaybe<Scalars["String"]["input"]>;
  role?: InputMaybe<RoleType>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  tenantId?: InputMaybe<Scalars["ID"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum InviteStatusType {
  Accepted = "ACCEPTED",
  Pending = "PENDING",
  Rejected = "REJECTED",
}

export enum InviteType {
  Media = "MEDIA",
  Meet = "MEET",
  Room = "ROOM",
  Shelf = "SHELF",
  Space = "SPACE",
  Tenant = "TENANT",
}

export type InviteUserWhileCreatingSpaceInput = {
  email?: InputMaybe<Scalars["String"]["input"]>;
  message?: InputMaybe<Scalars["String"]["input"]>;
  role: RoleType;
  userId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type JoinDateFilterObject = {
  after?: InputMaybe<Scalars["String"]["input"]>;
  at?: InputMaybe<Scalars["String"]["input"]>;
  before?: InputMaybe<Scalars["String"]["input"]>;
  between?: InputMaybe<BetweenObjet>;
};

export type LeaveASpaceInput = {
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type LinkData = {
  link: Scalars["String"]["input"];
  linkMetaData?: InputMaybe<LinkMetaDataInput>;
  linkType: LinkTypeEnum;
};

export type LinkMetaDataInput = {
  /**   Keywords are a list of strings. */
  author?: InputMaybe<Scalars["String"]["input"]>;
  canEmbed?: InputMaybe<Scalars["Boolean"]["input"]>;
  canonicalUrl?: InputMaybe<Scalars["String"]["input"]>;
  charset?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  keywords?: InputMaybe<Array<Scalars["String"]["input"]>>;
  openGraphData?: InputMaybe<Scalars["String"]["input"]>;
  platform?: InputMaybe<PlatformInput>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  twitterCardData?: InputMaybe<Scalars["String"]["input"]>;
  viewportSettings?: InputMaybe<Scalars["String"]["input"]>;
};

export type LinkMetaDataInputSubscription = {
  /**   Keywords are a list of strings. */
  author?: InputMaybe<Scalars["String"]["input"]>;
  canEmbed?: InputMaybe<Scalars["Boolean"]["input"]>;
  canonicalUrl?: InputMaybe<Scalars["String"]["input"]>;
  charset?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  keywords?: InputMaybe<Array<Scalars["String"]["input"]>>;
  openGraphData?: InputMaybe<Scalars["String"]["input"]>;
  platform?: InputMaybe<PlatformInputSubscription>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  twitterCardData?: InputMaybe<Scalars["String"]["input"]>;
  viewportSettings?: InputMaybe<Scalars["String"]["input"]>;
};

export enum LinkTypeEnum {
  Blog = "BLOG",
  Link = "LINK",
}

export type ListAdminMessageInput = {
  adminMessageFilter?: InputMaybe<AdminMessageFilter>;
  spaceMessageInput: SpaceMessageInput;
};

export type MediaDataInputSubscription = {
  _id: Scalars["ID"]["input"];
  access?: InputMaybe<SpaceAccessEnum>;
  audioMetaData?: InputMaybe<AudioMetaDataInputSubscription>;
  author?: InputMaybe<Scalars["ID"]["input"]>;
  averageRatings?: InputMaybe<Scalars["Float"]["input"]>;
  blogId?: InputMaybe<Scalars["ID"]["input"]>;
  createdAt?: InputMaybe<Scalars["String"]["input"]>;
  customThumbnail?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *   link: String #2
   *  title: String #1
   */
  description?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *   author: Member
   *  thumbnail: String
   */
  downloadUrl?: InputMaybe<Scalars["String"]["input"]>;
  fileMetaData?: InputMaybe<FileMetaDataInputSubscription>;
  hash?: InputMaybe<Scalars["String"]["input"]>;
  image: Scalars["String"]["input"];
  imageHash?: InputMaybe<Scalars["String"]["input"]>;
  imageMetaData?: InputMaybe<ImageMetaDataInputSubscription>;
  linkMetaData?: InputMaybe<LinkMetaDataInputSubscription>;
  linkType?: InputMaybe<LinkTypeEnum>;
  loading?: InputMaybe<Scalars["Boolean"]["input"]>;
  location?: InputMaybe<Scalars["String"]["input"]>;
  mediaType: MediaTypeEnum;
  modifiedAt?: InputMaybe<Scalars["String"]["input"]>;
  myRating?: InputMaybe<Scalars["Float"]["input"]>;
  name: Scalars["String"]["input"];
  platform?: InputMaybe<PlatformInputSubscription>;
  pricing?: InputMaybe<PricingInputSubscription>;
  ratingsCount?: InputMaybe<Scalars["Float"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  size?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  tags?: InputMaybe<Array<Scalars["String"]["input"]>>;
  thumbnail?: InputMaybe<Scalars["String"]["input"]>;
  totalRatings?: InputMaybe<Scalars["Float"]["input"]>;
  /**  2 */
  type?: InputMaybe<Scalars["String"]["input"]>;
  /**  1 */
  url: Scalars["String"]["input"];
  videoMetaData?: InputMaybe<VideoMetaDataInputSubscription>;
};

export type MediaFileInput = {
  _id?: InputMaybe<Scalars["String"]["input"]>;
  access?: InputMaybe<SpaceAccessEnum>;
  audioMetaData?: InputMaybe<AudioMetaDataInput>;
  blogId?: InputMaybe<Scalars["String"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *   link: String #2
   *  title: String #1
   */
  description?: InputMaybe<Scalars["String"]["input"]>;
  downloadUrl?: InputMaybe<Scalars["String"]["input"]>;
  fileMetaData?: InputMaybe<FileMetaDataInput>;
  fileType?: InputMaybe<Scalars["String"]["input"]>;
  fromMessage?: InputMaybe<Scalars["Boolean"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  hash?: InputMaybe<Scalars["String"]["input"]>;
  image: Scalars["String"]["input"];
  imageHash?: InputMaybe<Scalars["String"]["input"]>;
  imageMetaData?: InputMaybe<ImageMetaDataInput>;
  linkMetaData?: InputMaybe<LinkMetaDataInput>;
  linkType?: InputMaybe<LinkTypeEnum>;
  loading?: InputMaybe<Scalars["Boolean"]["input"]>;
  mediaType: MediaTypeEnum;
  meetInfo?: InputMaybe<Scalars["ID"]["input"]>;
  name: Scalars["String"]["input"];
  platform?: InputMaybe<PlatformInput>;
  roomInfo?: InputMaybe<Scalars["ID"]["input"]>;
  senderInfo?: InputMaybe<Scalars["String"]["input"]>;
  size?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  spaceInfo?: InputMaybe<Scalars["ID"]["input"]>;
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  thumbnail?: InputMaybe<Scalars["String"]["input"]>;
  /**  2 */
  type?: InputMaybe<Scalars["String"]["input"]>;
  /**  1 */
  url: Scalars["String"]["input"];
  users?: InputMaybe<Array<Scalars["String"]["input"]>>;
  videoMetaData?: InputMaybe<VideoMetaDataInput>;
};

export type MediaPricingInput = {
  cost: Scalars["Float"]["input"];
  currency: Scalars["String"]["input"];
  discount: Scalars["Float"]["input"];
};

export type MediaSettingsInput = {
  embeddedCode?: InputMaybe<Scalars["String"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["Boolean"]["input"]>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  mediaAccess: SpaceAccessEnum;
};

export enum MediaTypeEnum {
  All = "ALL",
  Audio = "AUDIO",
  Blog = "BLOG",
  File = "FILE",
  Image = "IMAGE",
  Link = "LINK",
  Video = "VIDEO",
}

export enum MeetActiveStatus {
  Activated = "ACTIVATED",
  Closed = "CLOSED",
  Paused = "PAUSED",
}

export type MeetFilterInput = {
  meetStatus: MeetStatusEnum;
  meetupType: MeetupTypeEnum;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type MeetForStreamInput = {
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  createdBy?: InputMaybe<Scalars["ID"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  isScheduleMeetup?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetId: Scalars["String"]["input"];
  meetStatus?: InputMaybe<MeetStatusEnum>;
  meetUsersType: MeetUsersTypeEnum;
  meetupType: MeetupTypeEnum;
  name: Scalars["String"]["input"];
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["ID"]["input"]>;
  scheduleMessageSetting?: InputMaybe<ScheduleMessageSettingInput>;
  space: Scalars["String"]["input"];
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
  tenant?: InputMaybe<Scalars["String"]["input"]>;
  tenantId?: InputMaybe<Scalars["ID"]["input"]>;
  users?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type MeetInfoGlobalInput = {
  email?: InputMaybe<Scalars["String"]["input"]>;
  joinStatus: MeetingJoinStatusEnum;
  meetId: Scalars["String"]["input"];
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum MeetStatusEnum {
  Closed = "CLOSED",
  Created = "CREATED",
  NotClosed = "NOT_CLOSED",
  Scheduled = "SCHEDULED",
  Started = "STARTED",
}

export enum MeetUsersTypeEnum {
  Custom = "CUSTOM",
  EntityType = "ENTITY_TYPE",
  Group = "GROUP",
  OneToOne = "ONE_TO_ONE",
  SelectFromEntity = "SELECT_FROM_ENTITY",
}

export enum MeetingJoinStatusEnum {
  Maybe = "MAYBE",
  No = "NO",
  Waiting = "WAITING",
  Yes = "YES",
}

export type MeetupSolutionsInput = {
  broadCast: Scalars["Boolean"]["input"];
  meet: Scalars["Boolean"]["input"];
  meetings: Scalars["Boolean"]["input"];
  webinars: Scalars["Boolean"]["input"];
};

export enum MeetupTypeEnum {
  All = "ALL",
  Broadcast = "BROADCAST",
  Meet = "MEET",
  Meeting = "MEETING",
  MeetNow = "MEET_NOW",
  Webinar = "WEBINAR",
}

export type MemberInputSubscription = {
  _id: Scalars["ID"]["input"];
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  displayName?: InputMaybe<Scalars["String"]["input"]>;
  email: Scalars["String"]["input"];
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  hasDisabled?: InputMaybe<Scalars["Boolean"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  lastAccess?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
  location?: InputMaybe<Scalars["String"]["input"]>;
  phoneNumber?: InputMaybe<Scalars["String"]["input"]>;
  postCount?: InputMaybe<Scalars["Float"]["input"]>;
  role?: InputMaybe<RoleType>;
  tenantId?: InputMaybe<TenantInputSubscription>;
  timeZone?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  userType?: InputMaybe<Scalars["String"]["input"]>;
};

export type MentionListFilter = {
  includeMe?: InputMaybe<Scalars["Boolean"]["input"]>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type MentionsQueryInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type MessageInput = {
  adminMessageFilter?: InputMaybe<AdminMessageFilter>;
  /**   linkData: LinkData */
  archiveId?: InputMaybe<Scalars["ID"]["input"]>;
  blogId?: InputMaybe<Scalars["String"]["input"]>;
  chatId?: InputMaybe<Scalars["ID"]["input"]>;
  content: Scalars["String"]["input"];
  files?: InputMaybe<Array<MediaFileInput>>;
  inviteId?: InputMaybe<Scalars["ID"]["input"]>;
  isAdminMessage?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  linkUrls?: InputMaybe<Array<Scalars["String"]["input"]>>;
  mediaId?: InputMaybe<Scalars["String"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  /**   images: [ImageInput] */
  mentions?: InputMaybe<Array<Scalars["String"]["input"]>>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  plainContent?: InputMaybe<Scalars["String"]["input"]>;
  privateMessageReceivers?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  receiverId?: InputMaybe<Scalars["ID"]["input"]>;
  replySiblingParentId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type MessageInputSubscription = {
  _id?: InputMaybe<Scalars["String"]["input"]>;
  archiveInfo?: InputMaybe<BasicSpaceArchiveInputSubscription>;
  blogId?: InputMaybe<Scalars["ID"]["input"]>;
  blogInfo?: InputMaybe<BasicSpaceBlogInputSubscription>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  chatInfo?: InputMaybe<ChatInfoInput>;
  content?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  emojis?: InputMaybe<Array<EmojiInput>>;
  files?: InputMaybe<Array<MediaDataInputSubscription>>;
  hasReply?: InputMaybe<Scalars["Boolean"]["input"]>;
  homeId?: InputMaybe<Scalars["String"]["input"]>;
  images?: InputMaybe<Array<MediaDataInputSubscription>>;
  isPinned?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  /**  MediaDataType */
  links?: InputMaybe<Array<MediaDataInputSubscription>>;
  loading?: InputMaybe<Scalars["Boolean"]["input"]>;
  mediaId?: InputMaybe<Scalars["ID"]["input"]>;
  mediaInfo?: InputMaybe<BasicMediaDataInputSubscription>;
  meetInfo?: InputMaybe<BasicMeetupInputSubscription>;
  mentions?: InputMaybe<Array<Scalars["String"]["input"]>>;
  modifiedAt?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  pinnedBy?: InputMaybe<Array<Scalars["String"]["input"]>>;
  plainContent?: InputMaybe<Scalars["String"]["input"]>;
  privateMessageReceivers?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  /**
   *  Don't remove and its related for subscription
   *  senderProfile: UserProfile #receiverProfile must be removed
   *  receiverProfile: UserProfile #sender profile must be removed
   */
  receiverInfo?: InputMaybe<UserProfileInputSubscription>;
  replies?: InputMaybe<Array<MessageInputSubscription>>;
  replySiblingParentId?: InputMaybe<MessageInputSubscription>;
  /**  Don't remove and its related for subscription */
  room?: InputMaybe<Scalars["String"]["input"]>;
  roomInfo?: InputMaybe<BasicRoomInputSubscription>;
  seenBy?: InputMaybe<Array<Scalars["String"]["input"]>>;
  /**  MediaDataType */
  senderId?: InputMaybe<Scalars["String"]["input"]>;
  senderInfo?: InputMaybe<UserProfileInputSubscription>;
  space?: InputMaybe<Scalars["String"]["input"]>;
  /**  Don't remove and its related for subscription */
  spaceInfo?: InputMaybe<BasicSpaceInputSubscription>;
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  totalReplies?: InputMaybe<Scalars["Int"]["input"]>;
  /**  Don't remove and its related for subscription */
  userSpace?: InputMaybe<Scalars["String"]["input"]>;
};

export enum MessageOrderType {
  Ascending = "ASCENDING",
  Descending = "DESCENDING",
}

export enum MessageType {
  Room = "ROOM",
  Space = "SPACE",
  User = "USER",
}

export enum ModelSortDirection {
  Asc = "ASC",
  Desc = "DESC",
}

export type MongoQueryInput = {
  limit: Scalars["Int"]["input"];
  nextPage?: InputMaybe<Scalars["Int"]["input"]>;
};

export type NewApplicationInput = {
  addedBy?: InputMaybe<Scalars["ID"]["input"]>;
  authentication_url?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  isAuthenticated?: InputMaybe<Scalars["Boolean"]["input"]>;
  isInstalled?: InputMaybe<Scalars["Boolean"]["input"]>;
  isTurnedOn?: InputMaybe<Scalars["Boolean"]["input"]>;
  logo?: InputMaybe<Scalars["String"]["input"]>;
  name: Scalars["String"]["input"];
  redirect_url?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  version?: InputMaybe<Scalars["String"]["input"]>;
};

export type NewInviteInput = {
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  inviteType: InviteType;
  mediaVersionId?: InputMaybe<Scalars["String"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  message?: InputMaybe<Scalars["String"]["input"]>;
  role?: InputMaybe<RoleType>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  shelfVersionId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  tenantId?: InputMaybe<Scalars["ID"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
  userName?: InputMaybe<Scalars["String"]["input"]>;
};

export type NewMediaDataInput = {
  /**
   *   images: [ImageInput!]
   *  links: [MediaFileInput!]
   */
  archiveId: Scalars["String"]["input"];
  files?: InputMaybe<Array<MediaFileInput>>;
};

export type NotificationInput = {
  space: Scalars["String"]["input"];
};

export enum NotificationType {
  DirectMessage = "DIRECT_MESSAGE",
  Mention = "MENTION",
  NewActiveChat = "NEW_ACTIVE_CHAT",
  Room = "ROOM",
}

export enum NotificationTypeEnum {
  App = "APP",
  Blog = "BLOG",
  Content = "CONTENT",
  Meetup = "MEETUP",
  Mention = "MENTION",
  Message = "MESSAGE",
  Participant = "PARTICIPANT",
  Room = "ROOM",
  Saved = "SAVED",
}

export type ParticipantAccessInput = {
  app: TenantRoleType;
  creatingMeetups: TenantRoleType;
  creatingRoom: TenantRoleType;
  invitingParticipants: TenantRoleType;
  libraryCollection: TenantRoleType;
  publishingPosts: TenantRoleType;
};

export type ParticipantMessageInput = {
  content?: InputMaybe<Scalars["String"]["input"]>;
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  senderId?: InputMaybe<Scalars["String"]["input"]>;
  senderInfo?: InputMaybe<UserProfileInput>;
  space?: InputMaybe<Scalars["String"]["input"]>;
};

export type ParticipantsSettingsInput = {
  chatHistory: Scalars["Boolean"]["input"];
  directMessage: Scalars["Boolean"]["input"];
  location: Scalars["Boolean"]["input"];
  meetCall: Scalars["Boolean"]["input"];
  profileView: Scalars["Boolean"]["input"];
};

export type PinListQueryInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type PinMessageInput = {
  _id: Scalars["String"]["input"];
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type PinQueryInput = {
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  limit: Scalars["Int"]["input"];
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type PlatformInput = {
  favicon?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type PlatformInputSubscription = {
  favicon?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type PricingInputSubscription = {
  cost: Scalars["Float"]["input"];
  currency: Scalars["String"]["input"];
  discount: Scalars["String"]["input"];
};

export type ProfileVisibilityInput = {
  directMeet: Scalars["Boolean"]["input"];
  directMessage: Scalars["Boolean"]["input"];
  isTurnedOn: Scalars["Boolean"]["input"];
  latestPostAndContent: Scalars["Boolean"]["input"];
  location: Scalars["Boolean"]["input"];
};

/**   Dynamo lambda */
export type QueryInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
};

export enum QueryType {
  All = "ALL",
  File = "FILE",
  Image = "IMAGE",
  Link = "LINK",
}

export enum Recording {
  Daily = "DAILY",
  HalfYearly = "HALF_YEARLY",
  Monthly = "MONTHLY",
  None = "NONE",
  Weekly = "WEEKLY",
  Yearly = "YEARLY",
}

export enum RecurringEnum {
  Daily = "DAILY",
  Monthly = "MONTHLY",
  Only = "ONLY",
  Weekly = "WEEKLY",
  Yearly = "YEARLY",
}

export type RemoveAVersionFromShelfInput = {
  mediaVersionId: Scalars["String"]["input"];
  shelfVersionId: Scalars["String"]["input"];
};

export type RemoveMeetScheduleMembersInput = {
  meetId: Scalars["String"]["input"];
  removeMembers: Array<RemoveMember>;
};

export type RemoveMember = {
  email?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type RemoveMemberFromASpaceInput = {
  spaceId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type RemoveMemberFromASpaceRoomInput = {
  spaceId: Scalars["String"]["input"];
  spaceRoomId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type RemoveUsersInput = {
  room?: InputMaybe<Scalars["String"]["input"]>;
  space?: InputMaybe<Scalars["String"]["input"]>;
  userIds: Array<Scalars["String"]["input"]>;
};

export type ReplyMessageInput = {
  files?: InputMaybe<Array<FileInput>>;
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  parentId: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type RequestAccessInput = {
  inviteType: InviteType;
  mediaVersionId?: InputMaybe<Scalars["String"]["input"]>;
  note?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  shelfVersionId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type RequestShelfAccessInput = {
  inviteType?: InputMaybe<InviteType>;
  mediaVersionId?: InputMaybe<Scalars["String"]["input"]>;
  note?: InputMaybe<Scalars["String"]["input"]>;
  roomDbId?: InputMaybe<Scalars["String"]["input"]>;
  shelfVersionId: Scalars["String"]["input"];
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum RoleType {
  Admin = "ADMIN",
  All = "ALL",
  Facilitator = "FACILITATOR",
  Guest = "GUEST",
  Member = "MEMBER",
  Moderator = "MODERATOR",
  Organizer = "ORGANIZER",
  Owner = "OWNER",
  Participant = "PARTICIPANT",
  Restricted = "RESTRICTED",
  Unauthorized = "UNAUTHORIZED",
  User = "USER",
}

export type RoomMessageInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room: Scalars["String"]["input"];
  space: Scalars["String"]["input"];
};

export type ScheduleMessageMemberInput = {
  content?: InputMaybe<Scalars["String"]["input"]>;
  email?: InputMaybe<Scalars["String"]["input"]>;
  files?: InputMaybe<Array<MediaFileInput>>;
  linkUrls?: InputMaybe<Array<Scalars["String"]["input"]>>;
  message?: InputMaybe<Scalars["String"]["input"]>;
  plainContent?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type ScheduleMessageSettingInput = {
  date?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  duration?: InputMaybe<Scalars["String"]["input"]>;
  recurring?: InputMaybe<Scalars["String"]["input"]>;
  time?: InputMaybe<Scalars["String"]["input"]>;
  weekdays?: InputMaybe<Array<InputMaybe<Scalars["String"]["input"]>>>;
};

export type SearchContextInput = {
  context: Scalars["String"]["input"];
  limit: Scalars["Int"]["input"];
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type SingleUserMessagesInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum SpaceAccessEnum {
  Private = "PRIVATE",
  Public = "PUBLIC",
  Secret = "SECRET",
}

export type SpaceHubSettingInput = {
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type SpaceMessageInput = {
  adminChatIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  blogId?: InputMaybe<Scalars["String"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  directMessageId?: InputMaybe<Scalars["String"]["input"]>;
  directMessagesReceiverIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  filter?: InputMaybe<FileBundleFilter>;
  getPastMeetUp?: InputMaybe<Scalars["Boolean"]["input"]>;
  inviteId?: InputMaybe<Scalars["String"]["input"]>;
  isAdminList?: InputMaybe<Scalars["Boolean"]["input"]>;
  limit: Scalars["Int"]["input"];
  mediaId?: InputMaybe<Scalars["String"]["input"]>;
  meetFilter?: InputMaybe<MeetFilterInput>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum SpaceRoleType {
  Facilitator = "FACILITATOR",
  Guest = "GUEST",
  Moderator = "MODERATOR",
  Participant = "PARTICIPANT",
  Restricted = "RESTRICTED",
}

export enum SpaceRoomRoleType {
  Facilitator = "FACILITATOR",
  Guest = "GUEST",
  Participant = "PARTICIPANT",
  Restricted = "RESTRICTED",
}

export enum SpaceType {
  All = "ALL",
  Community = "COMMUNITY",
  Event = "EVENT",
  Provider = "PROVIDER",
  Work = "WORK",
}

export enum StatusType {
  CurrentTenantExist = "CURRENT_TENANT_EXIST",
  DifferentTenantExist = "DIFFERENT_TENANT_EXIST",
  UserNotExist = "USER_NOT_EXIST",
}

export type StreamControlSettingInput = {
  comments: ThreadSettingInput;
  meetups: ThreadSettingInput;
  streams: ThreadSettingInput;
};

export type StreamSettingsInput = {
  createPosts: Scalars["Boolean"]["input"];
  createRooms: Scalars["Boolean"]["input"];
  inviteParticipants: Scalars["Boolean"]["input"];
  libraryCollections: Scalars["Boolean"]["input"];
};

export type TenantInputSubscription = {
  _id: Scalars["ID"]["input"];
  appClientId?: InputMaybe<Scalars["String"]["input"]>;
  banner?: InputMaybe<Scalars["String"]["input"]>;
  colorMood?: InputMaybe<ColorMoodEnum>;
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  gqlHostURI?: InputMaybe<Scalars["String"]["input"]>;
  hubCover?: InputMaybe<Scalars["String"]["input"]>;
  isActive?: InputMaybe<Scalars["Boolean"]["input"]>;
  logo?: InputMaybe<Scalars["String"]["input"]>;
  ownerInfo?: InputMaybe<MemberInputSubscription>;
  primaryColor?: InputMaybe<Scalars["String"]["input"]>;
  replyToEmail?: InputMaybe<Scalars["String"]["input"]>;
  secondaryColor?: InputMaybe<Scalars["String"]["input"]>;
  tenantAddress?: InputMaybe<Scalars["String"]["input"]>;
  tenantEmail: Scalars["String"]["input"];
  tenantId: Scalars["String"]["input"];
  tenantName?: InputMaybe<Scalars["String"]["input"]>;
  tenantPackage?: InputMaybe<Scalars["String"]["input"]>;
  updatedAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  userPoolId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum TenantRoleType {
  Admin = "ADMIN",
  Guest = "GUEST",
  Member = "MEMBER",
  Organizer = "ORGANIZER",
  Owner = "OWNER",
  User = "USER",
}

export type Test = {
  age?: InputMaybe<Scalars["Int"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type ThreadSettingInput = {
  email: FlowEnum;
  feedFlow: FlowEnum;
  notification: FlowEnum;
};

export type TurnOnMeetActiveStatusInput = {
  meetId: Scalars["String"]["input"];
  status: MeetActiveStatus;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type UpdateAnApplicationSettingForAdminInput = {
  applicationId: Scalars["ID"]["input"];
  updateData: ApplicationEditData;
};

export type UpdateFileInfoInput = {
  audioMetaData?: InputMaybe<AudioMetaDataInput>;
  fileMetaData?: InputMaybe<FileMetaDataInput>;
  image: Scalars["String"]["input"];
  imageMetaData?: InputMaybe<ImageMetaDataInput>;
  loading: Scalars["Boolean"]["input"];
  mediaId: Scalars["String"]["input"];
  mediaType: MediaTypeEnum;
  name: Scalars["String"]["input"];
  type?: InputMaybe<Scalars["String"]["input"]>;
  /**  1 */
  url: Scalars["String"]["input"];
  videoMetaData?: InputMaybe<VideoMetaDataInput>;
};

export type UpdateFirstNameLastNameOfMeetGuest = {
  email: Scalars["String"]["input"];
  firstName: Scalars["String"]["input"];
  lastName: Scalars["String"]["input"];
  meetId: Scalars["String"]["input"];
};

export type UrlMetaDataInput = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  image: Scalars["String"]["input"];
  linkType?: InputMaybe<LinkTypeEnum>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  platform?: InputMaybe<PlatformInput>;
  thumbnail: Scalars["String"]["input"];
  url?: InputMaybe<Scalars["String"]["input"]>;
};

export type UserFileBundleInput = {
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  filter?: InputMaybe<FileBundleFilter>;
  fixedItems?: InputMaybe<Array<Scalars["String"]["input"]>>;
  limit: Scalars["Int"]["input"];
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  space: Scalars["String"]["input"];
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type UserFilesInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type UserFilterInput = {
  all?: InputMaybe<Scalars["Boolean"]["input"]>;
  /**  done */
  includeItems?: InputMaybe<Array<Scalars["String"]["input"]>>;
  individualRoom?: InputMaybe<Scalars["String"]["input"]>;
  /**  done */
  individualSpace?: InputMaybe<Scalars["String"]["input"]>;
  /**  done */
  joinDate?: InputMaybe<JoinDateFilterObject>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  membership?: InputMaybe<Array<Scalars["String"]["input"]>>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  participantsTypes?: InputMaybe<Array<RoleType>>;
  /**  done */
  searchText?: InputMaybe<Scalars["String"]["input"]>;
  spaceIds?: InputMaybe<Array<Scalars["String"]["input"]>>;
  /**  done */
  spaceTypes?: InputMaybe<Array<SpaceType>>;
  /**  done */
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
};

export type UserImagesInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type UserMessageInput = {
  blogIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  content: Scalars["String"]["input"];
  files?: InputMaybe<Array<FileInput>>;
  images?: InputMaybe<Array<InputMaybe<ImageInput>>>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  linkData?: InputMaybe<LinkData>;
  mentions?: InputMaybe<Array<Scalars["String"]["input"]>>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  receiverId: Scalars["ID"]["input"];
  space: Scalars["String"]["input"];
};

export type UserProfileInput = {
  _id: Scalars["ID"]["input"];
  createdAt?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  displayName: Scalars["String"]["input"];
  email?: InputMaybe<Scalars["String"]["input"]>;
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
  location?: InputMaybe<Scalars["String"]["input"]>;
  phoneNumber?: InputMaybe<Scalars["String"]["input"]>;
  role?: InputMaybe<RoleType>;
  timeZone?: InputMaybe<Scalars["String"]["input"]>;
};

export type UserProfileInputSubscription = {
  _id: Scalars["ID"]["input"];
  displayName: Scalars["String"]["input"];
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
  postCount?: InputMaybe<Scalars["Int"]["input"]>;
};

export type UserQueryMessageInput = {
  limit: Scalars["Int"]["input"];
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  receiverId: Scalars["ID"]["input"];
  space: Scalars["String"]["input"];
};

export type UserStatusInput = {
  online: Scalars["Boolean"]["input"];
};

export type UsersForSpaceInviteListInput = {
  meetupId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type VideoMetaDataInput = {
  album?: InputMaybe<Scalars["String"]["input"]>;
  artist?: InputMaybe<Scalars["String"]["input"]>;
  codecInformation?: InputMaybe<Scalars["String"]["input"]>;
  /**   Duration might be stored as a string (e.g., "03:45"). */
  dimensions?: InputMaybe<DimensionInput>;
  /**   Track number is typically an integer. */
  duration?: InputMaybe<Scalars["String"]["input"]>;
  genre?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  /**   Year should be an integer (e.g., 2023). */
  trackNumber?: InputMaybe<Scalars["Int"]["input"]>;
  year?: InputMaybe<Scalars["Int"]["input"]>;
};

export type VideoMetaDataInputSubscription = {
  album?: InputMaybe<Scalars["String"]["input"]>;
  artist?: InputMaybe<Scalars["String"]["input"]>;
  codecInformation?: InputMaybe<Scalars["String"]["input"]>;
  /**   Duration might be stored as a string (e.g., "03:45"). */
  dimensions?: InputMaybe<DimensionInputSubscription>;
  /**   Track number is typically an integer. */
  duration?: InputMaybe<Scalars["String"]["input"]>;
  genre?: InputMaybe<Scalars["String"]["input"]>;
  title?: InputMaybe<Scalars["String"]["input"]>;
  /**   Year should be an integer (e.g., 2023). */
  trackNumber?: InputMaybe<Scalars["Int"]["input"]>;
  year?: InputMaybe<Scalars["Int"]["input"]>;
};

export type ViewGroupItemsInput = {
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  slug: Scalars["String"]["input"];
};

export enum WeekDayEnum {
  All = "ALL",
  Friday = "FRIDAY",
  Monday = "MONDAY",
  None = "NONE",
  Saturday = "SATURDAY",
  Sunday = "SUNDAY",
  Thursday = "THURSDAY",
  Tuesday = "TUESDAY",
  Wednesday = "WEDNESDAY",
}

export type WithdrawInviteInput = {
  mediaVersionId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["Boolean"]["input"]>;
  shelfVersionId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export enum InviteCategoryEnum {
  AdminRequest = "ADMIN_REQUEST",
  UserRequest = "USER_REQUEST",
}

export type InviteInputData = {
  invites?: InputMaybe<Array<InviteInput>>;
  notRegisteredEmails?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type BreadcrumbQueryVariables = Exact<{
  space: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  meetup?: InputMaybe<Scalars["ID"]["input"]>;
  bRoom?: InputMaybe<Scalars["ID"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type BreadcrumbQuery = {
  __typename?: "Query";
  getBreadCrumb: {
    __typename?: "BreadCrumb";
    chatUserName?: string | null;
    space: {
      __typename?: "BasicSpace";
      name: string;
      slug: string;
      spaceType: string;
    };
    room?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetup?: {
      __typename?: "BasicMeetup";
      slug?: string | null;
      name?: string | null;
    } | null;
    bRoom?: { __typename?: "BasicBRoom"; slug: string; name: string } | null;
  };
};

export type ApplicationFragment = {
  __typename?: "Application";
  _id: string;
  slug: string;
  name: string;
  description: string;
  logo?: string | null;
};

export type ApplicationSettingFragment = {
  __typename?: "ApplicationSetting";
  _id: string;
  isTurnedOn?: boolean | null;
  installedAt?: any | null;
  appId: {
    __typename?: "Application";
    _id: string;
    slug: string;
    name: string;
    description: string;
    logo?: string | null;
  };
};

export type InstalledAppsQueryVariables = Exact<{
  input: ApplicationSettingInput;
}>;

export type InstalledAppsQuery = {
  __typename?: "Query";
  getAllInstalledApps: Array<{
    __typename?: "ApplicationSetting";
    _id: string;
    isTurnedOn?: boolean | null;
    installedAt?: any | null;
    appId: {
      __typename?: "Application";
      _id: string;
      slug: string;
      name: string;
      description: string;
      logo?: string | null;
    };
  }>;
};

export type RecommendedAppsQueryVariables = Exact<{
  input: ApplicationSettingInput;
}>;

export type RecommendedAppsQuery = {
  __typename?: "Query";
  getAllRecommendedApps: Array<{
    __typename?: "ApplicationSetting";
    _id: string;
    isTurnedOn?: boolean | null;
    installedAt?: any | null;
    appId: {
      __typename?: "Application";
      _id: string;
      slug: string;
      name: string;
      description: string;
      logo?: string | null;
    };
  }>;
};

export type AppDetailsQueryVariables = Exact<{
  slug: Scalars["String"]["input"];
}>;

export type AppDetailsQuery = {
  __typename?: "Query";
  getApplicationBySlugForAdmin: {
    __typename?: "Application";
    _id: string;
    slug: string;
    name: string;
    description: string;
    logo?: string | null;
  };
};

export type AppSettingIdQueryVariables = Exact<{
  input: GetApplicationSettingIdInput;
}>;

export type AppSettingIdQuery = {
  __typename?: "Query";
  getApplicationSettingId: string;
};

export type UpdateAnApplicationSettingForUserMutationVariables = Exact<{
  input: EditApplicationSetting;
}>;

export type UpdateAnApplicationSettingForUserMutation = {
  __typename?: "Mutation";
  updateAnApplicationSettingForUser: {
    __typename?: "ApplicationSetting";
    _id: string;
    isTurnedOn?: boolean | null;
    installedAt?: any | null;
    appId: {
      __typename?: "Application";
      _id: string;
      slug: string;
      name: string;
      description: string;
      logo?: string | null;
    };
  };
};

export type DeleteAnApplicationForUserMutationVariables = Exact<{
  appSettingId: Scalars["String"]["input"];
}>;

export type DeleteAnApplicationForUserMutation = {
  __typename?: "Mutation";
  deleteAnApplicationForUser: string;
};

export type BlogFragment = {
  __typename?: "SpaceBlog";
  _id: string;
  slug: string;
  title: string;
  body?: string | null;
  description?: string | null;
  createdAt: any;
  updatedAt: any;
  coverImage?: string | null;
  images?: Array<string> | null;
  averageRatings?: number | null;
  ratingsCount?: number | null;
  totalRatings?: number | null;
  myRating?: number | null;
  type?: string | null;
  author: {
    __typename?: "Member";
    _id: string;
    firstName?: string | null;
    lastName?: string | null;
    displayName?: string | null;
  };
  spaceId: { __typename?: "BasicSpace"; slug: string; spaceType: string };
};

export type CreateBlogMutationVariables = Exact<{
  space: Scalars["String"]["input"];
  archive: Scalars["ID"]["input"];
  title: Scalars["String"]["input"];
  body?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type CreateBlogMutation = {
  __typename?: "Mutation";
  createNewSpaceBlog: {
    __typename?: "SpaceBlog";
    _id: string;
    slug: string;
    title: string;
    body?: string | null;
    description?: string | null;
    createdAt: any;
    updatedAt: any;
    coverImage?: string | null;
    images?: Array<string> | null;
    averageRatings?: number | null;
    ratingsCount?: number | null;
    totalRatings?: number | null;
    myRating?: number | null;
    type?: string | null;
    author: {
      __typename?: "Member";
      _id: string;
      firstName?: string | null;
      lastName?: string | null;
      displayName?: string | null;
    };
    spaceId: { __typename?: "BasicSpace"; slug: string; spaceType: string };
  };
};

export type EditBlogMutationVariables = Exact<{
  input: EditSpaceBlog;
}>;

export type EditBlogMutation = {
  __typename?: "Mutation";
  editASpaceBlog: {
    __typename?: "SpaceBlog";
    _id: string;
    slug: string;
    title: string;
    body?: string | null;
    description?: string | null;
    createdAt: any;
    updatedAt: any;
    coverImage?: string | null;
    images?: Array<string> | null;
    averageRatings?: number | null;
    ratingsCount?: number | null;
    totalRatings?: number | null;
    myRating?: number | null;
    type?: string | null;
    author: {
      __typename?: "Member";
      _id: string;
      firstName?: string | null;
      lastName?: string | null;
      displayName?: string | null;
    };
    spaceId: { __typename?: "BasicSpace"; slug: string; spaceType: string };
  };
};

export type DeleteBlogMutationVariables = Exact<{
  input: GetASpaceBlogById;
}>;

export type DeleteBlogMutation = {
  __typename?: "Mutation";
  deleteSpaceBlog: string;
};

export type BlogsQueryVariables = Exact<{
  input: GetAllSpaceBlogInput;
}>;

export type BlogsQuery = {
  __typename?: "Query";
  getAllSpaceBlogs: {
    __typename?: "SpaceBlogsWithTotal";
    total: number;
    blogs: Array<{
      __typename?: "SpaceBlog";
      _id: string;
      slug: string;
      title: string;
      body?: string | null;
      description?: string | null;
      createdAt: any;
      updatedAt: any;
      coverImage?: string | null;
      images?: Array<string> | null;
      averageRatings?: number | null;
      ratingsCount?: number | null;
      totalRatings?: number | null;
      myRating?: number | null;
      type?: string | null;
      author: {
        __typename?: "Member";
        _id: string;
        firstName?: string | null;
        lastName?: string | null;
        displayName?: string | null;
      };
      spaceId: { __typename?: "BasicSpace"; slug: string; spaceType: string };
    }>;
  };
};

export type GetASpaceBlogByIdQueryVariables = Exact<{
  input: GetASpaceBlogById;
}>;

export type GetASpaceBlogByIdQuery = {
  __typename?: "Query";
  getASpaceBlogById: {
    __typename?: "SpaceBlog";
    _id: string;
    slug: string;
    title: string;
    body?: string | null;
    description?: string | null;
    createdAt: any;
    updatedAt: any;
    coverImage?: string | null;
    images?: Array<string> | null;
    averageRatings?: number | null;
    ratingsCount?: number | null;
    totalRatings?: number | null;
    myRating?: number | null;
    type?: string | null;
    author: {
      __typename?: "Member";
      _id: string;
      firstName?: string | null;
      lastName?: string | null;
      displayName?: string | null;
    };
    spaceId: { __typename?: "BasicSpace"; slug: string; spaceType: string };
  };
};

export type BlogMetaQueryVariables = Exact<{
  input: GetASpaceBlogById;
}>;

export type BlogMetaQuery = {
  __typename?: "Query";
  getASpaceBlogById: { __typename?: "SpaceBlog"; title: string };
};

export type GetAllGroupsForATenantQueryVariables = Exact<{
  [key: string]: never;
}>;

export type GetAllGroupsForATenantQuery = {
  __typename?: "Query";
  getAllGroupsForATenant: Array<{
    __typename?: "Group";
    _id: string;
    description?: string | null;
    groupName: string;
    itemCount?: number | null;
    items: Array<string>;
    liveFilters?: boolean | null;
    slug: string;
    dynamicFilter?: {
      __typename?: "DynamicFilterType";
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    } | null;
  }>;
};

export type GetAllGroupsForASpaceQueryVariables = Exact<{
  input: GetAllGroupsForASpaceInput;
}>;

export type GetAllGroupsForASpaceQuery = {
  __typename?: "Query";
  getAllGroupsForASpace: Array<{
    __typename?: "Group";
    _id: string;
    description?: string | null;
    groupName: string;
    items: Array<string>;
    itemCount?: number | null;
    liveFilters?: boolean | null;
    slug: string;
    dynamicFilter?: {
      __typename?: "DynamicFilterType";
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    } | null;
  }>;
};

export type CreateNewGroupMutationVariables = Exact<{
  input: GroupInput;
}>;

export type CreateNewGroupMutation = {
  __typename?: "Mutation";
  createNewGroup: {
    __typename?: "Group";
    _id: string;
    description?: string | null;
    groupName: string;
    itemCount?: number | null;
    items: Array<string>;
    liveFilters?: boolean | null;
    slug: string;
    dynamicFilter?: {
      __typename?: "DynamicFilterType";
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    } | null;
  };
};

export type AddOrRemoveItemsOnGroupsMutationVariables = Exact<{
  input: AddOrRemoveItemsOnAGroupInput;
}>;

export type AddOrRemoveItemsOnGroupsMutation = {
  __typename?: "Mutation";
  addOrRemoveItemsOnGroups: Array<{
    __typename?: "NewGroupItemsCount";
    _id: string;
    groupName?: string | null;
    itemCount?: number | null;
    items: Array<string>;
    slug?: string | null;
  }>;
};

export type UpdateAGroupMutationVariables = Exact<{
  input: EditGroup;
}>;

export type UpdateAGroupMutation = {
  __typename?: "Mutation";
  updateAGroup: {
    __typename?: "Group";
    _id: string;
    description?: string | null;
    groupName: string;
    items: Array<string>;
    itemCount?: number | null;
    liveFilters?: boolean | null;
    slug: string;
    dynamicFilter?: {
      __typename?: "DynamicFilterType";
      dynamicFilterClient: string;
      dynamicFilterServer: string;
    } | null;
  };
};

export type DeleteAGroupMutationVariables = Exact<{
  input: GroupItemsInput;
}>;

export type DeleteAGroupMutation = {
  __typename?: "Mutation";
  deleteAGroup: string;
};

export type ViewItemsInAUserGroupQueryVariables = Exact<{
  input: ViewGroupItemsInput;
}>;

export type ViewItemsInAUserGroupQuery = {
  __typename?: "Query";
  viewItemsInAUserGroup: {
    __typename?: "UserProfileWithPagination";
    total: number;
    dynamicFilterServer?: string | null;
    dynamicFilterClient?: string | null;
    users: Array<{
      __typename?: "UserProfile";
      _id: string;
      createdAt?: any | null;
      displayName: string;
      email?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
      location?: string | null;
      phoneNumber?: string | null;
      role?: RoleType | null;
    }>;
  };
};

export type GroupMembersQueryVariables = Exact<{
  input: ViewGroupItemsInput;
}>;

export type GroupMembersQuery = {
  __typename?: "Query";
  viewItemsInAUserGroup: {
    __typename?: "UserProfileWithPagination";
    total: number;
    users: Array<{
      __typename?: "UserProfile";
      _id: string;
      createdAt?: any | null;
      displayName: string;
      email?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
      location?: string | null;
      phoneNumber?: string | null;
      role?: RoleType | null;
    }>;
  };
};

export type GetAdminIdQueryVariables = Exact<{
  input: AdminChatReferenceContext;
}>;

export type GetAdminIdQuery = {
  __typename?: "Query";
  getAdminChatReference: string;
};

export type JoinSpaceRequestMutationVariables = Exact<{
  input: RequestAccessInput;
}>;

export type JoinSpaceRequestMutation = {
  __typename?: "Mutation";
  requestSpaceAccess: string;
};

export type AcceptRequestAccessMutationVariables = Exact<{
  inviteId: Scalars["String"]["input"];
}>;

export type AcceptRequestAccessMutation = {
  __typename?: "Mutation";
  acceptRequestAccess: string;
};

export type CancelRequestSpaceAccessMutationVariables = Exact<{
  inviteId: Scalars["String"]["input"];
}>;

export type CancelRequestSpaceAccessMutation = {
  __typename?: "Mutation";
  cancelRequestSpaceAccess: string;
};

export type GetAllFavoriteEntitiesQueryVariables = Exact<{
  input: GetSpaceInput;
}>;

export type GetAllFavoriteEntitiesQuery = {
  __typename?: "Query";
  getAllFavoriteEntities: {
    __typename?: "EntitiesWithPagination";
    total: number;
    entities: Array<{
      __typename?: "EntityType";
      _id: string;
      name: string;
      slug: string;
      entityType?: EntityEnum | null;
      spaceType?: string | null;
      memberCount?: number | null;
      image?: {
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
      } | null;
      room?: {
        __typename?: "BasicRoom";
        slug: string;
        name: string;
        _id?: string | null;
      } | null;
      space?: {
        __typename?: "BasicSpace";
        _id: string;
        slug: string;
        name: string;
      } | null;
    }>;
  };
};

export type ToggleFavouriteMutationVariables = Exact<{
  input: AddToFavoriteListInput;
}>;

export type ToggleFavouriteMutation = {
  __typename?: "Mutation";
  addOrRemoveAnEntityToFavoriteList: {
    __typename?: "EntitiesWithPagination";
    entities: Array<{ __typename?: "EntityType"; _id: string }>;
  };
};

export type GetFavouriteStatusQueryVariables = Exact<{
  input: SpaceHubSettingInput;
}>;

export type GetFavouriteStatusQuery = {
  __typename?: "Query";
  checkIfItemAddedToFavoriteList: boolean;
};

export type UserBasicFragment = {
  __typename?: "UserProfile";
  _id: string;
  displayName: string;
  firstName?: string | null;
  email?: string | null;
  lastName?: string | null;
  role?: RoleType | null;
};

export type GetUserAndGroupDataQueryVariables = Exact<{
  input: MentionListFilter;
}>;

export type GetUserAndGroupDataQuery = {
  __typename?: "Query";
  getUserAndGroupData: Array<{
    __typename?: "GroupAndUser";
    _id: string;
    isGroup?: boolean | null;
    name: string;
  }>;
};

export type ContentFragment = {
  __typename?: "MediaDataType";
  _id: string;
  name: string;
  url: string;
  image: string;
  downloadUrl?: string | null;
  loading?: boolean | null;
  type?: string | null;
  mediaType: MediaTypeEnum;
  linkMetaData?: {
    __typename?: "LinkMetaData";
    canEmbed?: boolean | null;
    platform?: {
      __typename?: "Platform";
      name?: string | null;
      favicon?: string | null;
    } | null;
  } | null;
};

export type ContentsQueryVariables = Exact<{
  limit: Scalars["Int"]["input"];
  space: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  mediaType?: InputMaybe<MediaTypeEnum>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  fileType?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ContentsQuery = {
  __typename?: "Query";
  listUserFileBundle: {
    __typename?: "MediaTypesWithNextToken";
    nextToken?: string | null;
    mediaData: Array<{
      __typename?: "MediaDataType";
      type?: string | null;
      location?: string | null;
      size?: string | null;
      customThumbnail?: string | null;
      linkType?: LinkTypeEnum | null;
      blogId?: string | null;
      createdAt?: string | null;
      modifiedAt?: string | null;
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      mediaType: MediaTypeEnum;
      spaceInfo?: {
        __typename?: "BasicSpace";
        name: string;
        slug: string;
        spaceType: string;
        _id: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        slug: string;
        _id?: string | null;
      } | null;
      senderInfo?: {
        __typename?: "Member";
        image?: string | null;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        _id: string;
      } | null;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }>;
  };
};

export type OnThumbnailUploadConfirmedSubscriptionVariables = Exact<{
  id: Scalars["ID"]["input"];
}>;

export type OnThumbnailUploadConfirmedSubscription = {
  __typename?: "Subscription";
  onThumbnailUploadConfirmed: {
    __typename?: "UpdatedMediaDataType";
    _id: string;
    name?: string | null;
    url?: string | null;
    image?: string | null;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType?: MediaTypeEnum | null;
  };
};

export type GetContentQueryVariables = Exact<{
  mediaId: Scalars["String"]["input"];
}>;

export type GetContentQuery = {
  __typename?: "Query";
  getAMediaData: {
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  };
};

export type ChatFragment = {
  __typename?: "ChatInfo";
  chatUserName?: string | null;
  chatLogo?: string | null;
  userList?: Array<{
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    email?: string | null;
  }> | null;
};

export type ConversationFragment = {
  __typename?: "ChatData";
  _id?: string | null;
  chatId?: string | null;
  senderId?: string | null;
  plainContent?: string | null;
  createdAt?: any | null;
  chatInfo?: {
    __typename?: "ChatInfo";
    chatUserName?: string | null;
    chatLogo?: string | null;
    userList?: Array<{
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      email?: string | null;
    }> | null;
  } | null;
};

export type DirectMessageFragmentFragment = {
  __typename?: "Message";
  _id?: string | null;
  content?: string | null;
  createdAt?: any | null;
  plainContent?: string | null;
  senderId?: string | null;
  tenantId?: string | null;
  parentId?: string | null;
  totalReplies?: number | null;
  chatId?: string | null;
  files?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  links?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  meetInfo?: {
    __typename?: "BasicMeetup";
    meetId?: string | null;
    startedTime?: any | null;
    description?: string | null;
    name?: string | null;
    meetupType?: MeetupTypeEnum | null;
    meetStatus?: MeetStatusEnum | null;
    meetNowEndTime?: any | null;
    slug?: string | null;
    createdAt?: any | null;
    _id?: string | null;
    participants?: Array<{
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    }> | null;
  } | null;
  replySiblingParentId?: {
    __typename?: "Message";
    senderInfo?: {
      __typename?: "UserProfile";
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
  } | null;
  emojis?: Array<{
    __typename?: "Emoji";
    name: string;
    emoji: string;
    emojiCode: string;
    image: string;
    skinTone: string;
    userList?: Array<{
      __typename?: "EmojiUserList";
      userId: {
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
      };
    }> | null;
  }> | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    lastName?: string | null;
    firstName?: string | null;
  } | null;
  inviteInfo?: {
    __typename?: "Invite";
    status: string;
    inviteType: InviteType;
  } | null;
  chatInfo?: {
    __typename?: "ChatInfo";
    chatUserName?: string | null;
    chatLogo?: string | null;
    userList?: Array<{
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      email?: string | null;
    }> | null;
  } | null;
  adminSenderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    lastName?: string | null;
    firstName?: string | null;
  } | null;
};

export type DirectMessageFragment = {
  __typename?: "Message";
  _id?: string | null;
  content?: string | null;
  createdAt?: any | null;
  plainContent?: string | null;
  senderId?: string | null;
  tenantId?: string | null;
  parentId?: string | null;
  totalReplies?: number | null;
  chatId?: string | null;
  replies?: Array<{
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: any | null;
    plainContent?: string | null;
    senderId?: string | null;
    tenantId?: string | null;
    parentId?: string | null;
    totalReplies?: number | null;
    chatId?: string | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    inviteInfo?: {
      __typename?: "Invite";
      status: string;
      inviteType: InviteType;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      chatUserName?: string | null;
      chatLogo?: string | null;
      userList?: Array<{
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        email?: string | null;
      }> | null;
    } | null;
    adminSenderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
  }> | null;
  files?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  links?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  meetInfo?: {
    __typename?: "BasicMeetup";
    meetId?: string | null;
    startedTime?: any | null;
    description?: string | null;
    name?: string | null;
    meetupType?: MeetupTypeEnum | null;
    meetStatus?: MeetStatusEnum | null;
    meetNowEndTime?: any | null;
    slug?: string | null;
    createdAt?: any | null;
    _id?: string | null;
    participants?: Array<{
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    }> | null;
  } | null;
  replySiblingParentId?: {
    __typename?: "Message";
    senderInfo?: {
      __typename?: "UserProfile";
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
  } | null;
  emojis?: Array<{
    __typename?: "Emoji";
    name: string;
    emoji: string;
    emojiCode: string;
    image: string;
    skinTone: string;
    userList?: Array<{
      __typename?: "EmojiUserList";
      userId: {
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
      };
    }> | null;
  }> | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    lastName?: string | null;
    firstName?: string | null;
  } | null;
  inviteInfo?: {
    __typename?: "Invite";
    status: string;
    inviteType: InviteType;
  } | null;
  chatInfo?: {
    __typename?: "ChatInfo";
    chatUserName?: string | null;
    chatLogo?: string | null;
    userList?: Array<{
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      email?: string | null;
    }> | null;
  } | null;
  adminSenderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    lastName?: string | null;
    firstName?: string | null;
  } | null;
};

export type DirectConversationsQueryVariables = Exact<{
  input: ChatUsersQueryInput;
}>;

export type DirectConversationsQuery = {
  __typename?: "Query";
  listChatData: {
    __typename?: "ChatDataList";
    nextToken?: string | null;
    participants: Array<{
      __typename?: "ChatData";
      _id?: string | null;
      chatId?: string | null;
      senderId?: string | null;
      plainContent?: string | null;
      createdAt?: any | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        chatUserName?: string | null;
        chatLogo?: string | null;
        userList?: Array<{
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          email?: string | null;
        }> | null;
      } | null;
    }>;
  };
};

export type OnCreateDirectMessagesSubscriptionVariables = Exact<{
  tenantId: Scalars["String"]["input"];
  receiverId: Scalars["String"]["input"];
}>;

export type OnCreateDirectMessagesSubscription = {
  __typename?: "Subscription";
  onCreateDirectMessages: {
    __typename?: "ChatData";
    _id?: string | null;
    chatId?: string | null;
    senderId?: string | null;
    plainContent?: string | null;
    createdAt?: any | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      chatUserName?: string | null;
      chatLogo?: string | null;
      userList?: Array<{
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        email?: string | null;
      }> | null;
    } | null;
  };
};

export type AdminMessageQueryVariables = Exact<{
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  space: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  filter?: InputMaybe<AdminMessageFilter>;
}>;

export type AdminMessageQuery = {
  __typename?: "Query";
  listAdminMessages: {
    __typename?: "MessageConnection";
    isFirstPage?: boolean | null;
    chatId?: string | null;
    nextToken?: string | null;
    prevToken?: string | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: any | null;
      plainContent?: string | null;
      senderId?: string | null;
      tenantId?: string | null;
      parentId?: string | null;
      totalReplies?: number | null;
      chatId?: string | null;
      replies?: Array<{
        __typename?: "Message";
        _id?: string | null;
        content?: string | null;
        createdAt?: any | null;
        plainContent?: string | null;
        senderId?: string | null;
        tenantId?: string | null;
        parentId?: string | null;
        totalReplies?: number | null;
        chatId?: string | null;
        files?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        links?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        meetInfo?: {
          __typename?: "BasicMeetup";
          meetId?: string | null;
          startedTime?: any | null;
          description?: string | null;
          name?: string | null;
          meetupType?: MeetupTypeEnum | null;
          meetStatus?: MeetStatusEnum | null;
          meetNowEndTime?: any | null;
          slug?: string | null;
          createdAt?: any | null;
          _id?: string | null;
          participants?: Array<{
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            image?: string | null;
            lastName?: string | null;
          }> | null;
        } | null;
        replySiblingParentId?: {
          __typename?: "Message";
          senderInfo?: {
            __typename?: "UserProfile";
            displayName: string;
            lastName?: string | null;
            firstName?: string | null;
          } | null;
        } | null;
        emojis?: Array<{
          __typename?: "Emoji";
          name: string;
          emoji: string;
          emojiCode: string;
          image: string;
          skinTone: string;
          userList?: Array<{
            __typename?: "EmojiUserList";
            userId: {
              __typename?: "Member";
              _id: string;
              displayName?: string | null;
              firstName?: string | null;
              lastName?: string | null;
            };
          }> | null;
        }> | null;
        senderInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
        inviteInfo?: {
          __typename?: "Invite";
          status: string;
          inviteType: InviteType;
        } | null;
        chatInfo?: {
          __typename?: "ChatInfo";
          chatUserName?: string | null;
          chatLogo?: string | null;
          userList?: Array<{
            __typename?: "UserProfile";
            _id: string;
            displayName: string;
            email?: string | null;
          }> | null;
        } | null;
        adminSenderInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
      }> | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      inviteInfo?: {
        __typename?: "Invite";
        status: string;
        inviteType: InviteType;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        chatUserName?: string | null;
        chatLogo?: string | null;
        userList?: Array<{
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          email?: string | null;
        }> | null;
      } | null;
      adminSenderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
    }>;
  };
};

export type DirectMessageQueryVariables = Exact<{
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  space: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  mediaId?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  blogId?: InputMaybe<Scalars["String"]["input"]>;
  isAdminList?: InputMaybe<Scalars["Boolean"]["input"]>;
}>;

export type DirectMessageQuery = {
  __typename?: "Query";
  listDirectMessagesForAUser: {
    __typename?: "MessageConnection";
    isFirstPage?: boolean | null;
    chatId?: string | null;
    nextToken?: string | null;
    prevToken?: string | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: any | null;
      plainContent?: string | null;
      senderId?: string | null;
      tenantId?: string | null;
      parentId?: string | null;
      totalReplies?: number | null;
      chatId?: string | null;
      replies?: Array<{
        __typename?: "Message";
        _id?: string | null;
        content?: string | null;
        createdAt?: any | null;
        plainContent?: string | null;
        senderId?: string | null;
        tenantId?: string | null;
        parentId?: string | null;
        totalReplies?: number | null;
        chatId?: string | null;
        files?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        links?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        meetInfo?: {
          __typename?: "BasicMeetup";
          meetId?: string | null;
          startedTime?: any | null;
          description?: string | null;
          name?: string | null;
          meetupType?: MeetupTypeEnum | null;
          meetStatus?: MeetStatusEnum | null;
          meetNowEndTime?: any | null;
          slug?: string | null;
          createdAt?: any | null;
          _id?: string | null;
          participants?: Array<{
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            image?: string | null;
            lastName?: string | null;
          }> | null;
        } | null;
        replySiblingParentId?: {
          __typename?: "Message";
          senderInfo?: {
            __typename?: "UserProfile";
            displayName: string;
            lastName?: string | null;
            firstName?: string | null;
          } | null;
        } | null;
        emojis?: Array<{
          __typename?: "Emoji";
          name: string;
          emoji: string;
          emojiCode: string;
          image: string;
          skinTone: string;
          userList?: Array<{
            __typename?: "EmojiUserList";
            userId: {
              __typename?: "Member";
              _id: string;
              displayName?: string | null;
              firstName?: string | null;
              lastName?: string | null;
            };
          }> | null;
        }> | null;
        senderInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
        inviteInfo?: {
          __typename?: "Invite";
          status: string;
          inviteType: InviteType;
        } | null;
        chatInfo?: {
          __typename?: "ChatInfo";
          chatUserName?: string | null;
          chatLogo?: string | null;
          userList?: Array<{
            __typename?: "UserProfile";
            _id: string;
            displayName: string;
            email?: string | null;
          }> | null;
        } | null;
        adminSenderInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
      }> | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      inviteInfo?: {
        __typename?: "Invite";
        status: string;
        inviteType: InviteType;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        chatUserName?: string | null;
        chatLogo?: string | null;
        userList?: Array<{
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          email?: string | null;
        }> | null;
      } | null;
      adminSenderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
    }>;
  };
};

export type PostDirectMessageMutationVariables = Exact<{
  input?: InputMaybe<MessageInput>;
}>;

export type PostDirectMessageMutation = {
  __typename?: "Mutation";
  createDirectMessage?: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: any | null;
    plainContent?: string | null;
    senderId?: string | null;
    tenantId?: string | null;
    parentId?: string | null;
    totalReplies?: number | null;
    chatId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: any | null;
      plainContent?: string | null;
      senderId?: string | null;
      tenantId?: string | null;
      parentId?: string | null;
      totalReplies?: number | null;
      chatId?: string | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      inviteInfo?: {
        __typename?: "Invite";
        status: string;
        inviteType: InviteType;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        chatUserName?: string | null;
        chatLogo?: string | null;
        userList?: Array<{
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          email?: string | null;
        }> | null;
      } | null;
      adminSenderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
    }> | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    inviteInfo?: {
      __typename?: "Invite";
      status: string;
      inviteType: InviteType;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      chatUserName?: string | null;
      chatLogo?: string | null;
      userList?: Array<{
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        email?: string | null;
      }> | null;
    } | null;
    adminSenderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
  } | null;
};

export type OnDirectMessageSubscriptionVariables = Exact<{
  tenantId: Scalars["String"]["input"];
  chatId: Scalars["String"]["input"];
}>;

export type OnDirectMessageSubscription = {
  __typename?: "Subscription";
  onUserMessageCreatedByParticipant: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: any | null;
    plainContent?: string | null;
    senderId?: string | null;
    tenantId?: string | null;
    parentId?: string | null;
    totalReplies?: number | null;
    chatId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: any | null;
      plainContent?: string | null;
      senderId?: string | null;
      tenantId?: string | null;
      parentId?: string | null;
      totalReplies?: number | null;
      chatId?: string | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      inviteInfo?: {
        __typename?: "Invite";
        status: string;
        inviteType: InviteType;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        chatUserName?: string | null;
        chatLogo?: string | null;
        userList?: Array<{
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          email?: string | null;
        }> | null;
      } | null;
      adminSenderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
    }> | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    inviteInfo?: {
      __typename?: "Invite";
      status: string;
      inviteType: InviteType;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      chatUserName?: string | null;
      chatLogo?: string | null;
      userList?: Array<{
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        email?: string | null;
      }> | null;
    } | null;
    adminSenderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
  };
};

export type ChatDetailsQueryVariables = Exact<{
  chatId: Scalars["String"]["input"];
}>;

export type ChatDetailsQuery = {
  __typename?: "Query";
  getAChatInfo: {
    __typename?: "ChatInfo";
    chatUserName?: string | null;
    chatLogo?: string | null;
    userList?: Array<{
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      email?: string | null;
    }> | null;
  };
};

export type ChatUsersQueryVariables = Exact<{
  chatId: Scalars["String"]["input"];
}>;

export type ChatUsersQuery = {
  __typename?: "Query";
  getAChatInfo: {
    __typename?: "ChatInfo";
    userList?: Array<{
      __typename?: "UserProfile";
      _id: string;
      firstName?: string | null;
      lastName?: string | null;
      email?: string | null;
      displayName: string;
    }> | null;
  };
};

export type StartChatMutationVariables = Exact<{
  input: CreateNewChatInput;
}>;

export type StartChatMutation = {
  __typename?: "Mutation";
  createNewChat: string;
};

export type CheckConversationStatusQueryVariables = Exact<{
  userIds: Array<Scalars["String"]["input"]> | Scalars["String"]["input"];
}>;

export type CheckConversationStatusQuery = {
  __typename?: "Query";
  checkExistenceOfAChat: string;
};

export type GetTenantInviteInfoQueryVariables = Exact<{
  input: GetTenantInviteInfoInput;
}>;

export type GetTenantInviteInfoQuery = {
  __typename?: "Query";
  getTenantInviteInfo: {
    __typename?: "TenantInvitesWithPagination";
    total: number;
    tenantInvites: Array<{
      __typename?: "TenantInvite";
      _id: string;
      email: string;
      firstName?: string | null;
      lastName?: string | null;
      status?: string | null;
      displayName?: string | null;
      message?: string | null;
      role?: string | null;
      createdAt?: any | null;
      createdBy?: {
        __typename?: "UserProfile";
        _id: string;
        email?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        displayName: string;
        image?: string | null;
      } | null;
    }>;
  };
};

export type GetSpaceInviteInfoQueryVariables = Exact<{
  input: GetSpaceInviteInput;
}>;

export type GetSpaceInviteInfoQuery = {
  __typename?: "Query";
  getSpaceInviteInfo: {
    __typename?: "SpaceInvitesWithPagination";
    total: number;
    spaceInvites: Array<{
      __typename?: "SpaceInvite";
      _id: string;
      tenantId?: string | null;
      role?: string | null;
      status?: string | null;
      message?: string | null;
      joinDate?: any | null;
      createdAt?: any | null;
      userId?: {
        __typename?: "UserProfile";
        _id: string;
        email?: string | null;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        image?: string | null;
      } | null;
      createdBy?: {
        __typename?: "UserProfile";
        _id: string;
        email?: string | null;
        firstName?: string | null;
        image?: string | null;
        displayName: string;
      } | null;
    }>;
  };
};

export type WithdrawInviteMutationVariables = Exact<{
  input: WithdrawInviteInput;
}>;

export type WithdrawInviteMutation = {
  __typename?: "Mutation";
  withdrawInvite: string;
};

export type AcceptRoomInviteMutationVariables = Exact<{
  token: Scalars["String"]["input"];
}>;

export type AcceptRoomInviteMutation = {
  __typename?: "Mutation";
  acceptRoomInvite: string;
};

export type MessageFragmentMeetupFragment = {
  __typename?: "Message";
  _id?: string | null;
  space?: string | null;
  content?: string | null;
  createdAt?: any | null;
  mediaId?: string | null;
  blogId?: string | null;
  senderId?: string | null;
  chatId?: string | null;
  parentId?: string | null;
  isPinned?: boolean | null;
  totalReplies?: number | null;
  tenantId?: string | null;
  receiverId?: string | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    firstName?: string | null;
    lastName?: string | null;
  } | null;
  spaceInfo?: {
    __typename?: "BasicSpace";
    slug: string;
    name: string;
    spaceType: string;
  } | null;
  roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
  meetInfo?: {
    __typename?: "BasicMeetup";
    meetId?: string | null;
    description?: string | null;
    name?: string | null;
    meetupType?: MeetupTypeEnum | null;
    meetStatus?: MeetStatusEnum | null;
    meetNowEndTime?: any | null;
    slug?: string | null;
    createdAt?: any | null;
    _id?: string | null;
    participants?: Array<{
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    }> | null;
  } | null;
  replySiblingParentId?: {
    __typename?: "Message";
    senderInfo?: {
      __typename?: "UserProfile";
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
    } | null;
  } | null;
  mediaInfo?: {
    __typename?: "BasicMediaDataType";
    _id: string;
    name: string;
  } | null;
};

export type MessageMeetupFragment = {
  __typename?: "Message";
  _id?: string | null;
  space?: string | null;
  content?: string | null;
  createdAt?: any | null;
  mediaId?: string | null;
  blogId?: string | null;
  senderId?: string | null;
  chatId?: string | null;
  parentId?: string | null;
  isPinned?: boolean | null;
  totalReplies?: number | null;
  tenantId?: string | null;
  receiverId?: string | null;
  replies?: Array<{
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    receiverId?: string | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
      } | null;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
  }> | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    firstName?: string | null;
    lastName?: string | null;
  } | null;
  spaceInfo?: {
    __typename?: "BasicSpace";
    slug: string;
    name: string;
    spaceType: string;
  } | null;
  roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
  meetInfo?: {
    __typename?: "BasicMeetup";
    meetId?: string | null;
    description?: string | null;
    name?: string | null;
    meetupType?: MeetupTypeEnum | null;
    meetStatus?: MeetStatusEnum | null;
    meetNowEndTime?: any | null;
    slug?: string | null;
    createdAt?: any | null;
    _id?: string | null;
    participants?: Array<{
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    }> | null;
  } | null;
  replySiblingParentId?: {
    __typename?: "Message";
    senderInfo?: {
      __typename?: "UserProfile";
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
    } | null;
  } | null;
  mediaInfo?: {
    __typename?: "BasicMediaDataType";
    _id: string;
    name: string;
  } | null;
};

export type CreateNewMeetForStreamMutationVariables = Exact<{
  input: MeetForStreamInput;
}>;

export type CreateNewMeetForStreamMutation = {
  __typename?: "Mutation";
  createNewMeetForStream?: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    receiverId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      receiverId?: string | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
        } | null;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
      } | null;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
  } | null;
};

export type OnCreateNewMeetupSubscriptionVariables = Exact<{
  space?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type OnCreateNewMeetupSubscription = {
  __typename?: "Subscription";
  onCreateNewMeetup: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    receiverId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      receiverId?: string | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
        } | null;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
      } | null;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
  };
};

export type EditAMeetForStreamMutationVariables = Exact<{
  input: EditMeetStreamInput;
}>;

export type EditAMeetForStreamMutation = {
  __typename?: "Mutation";
  editAMeetForStream?: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    receiverId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      receiverId?: string | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
        } | null;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
      } | null;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
  } | null;
};

export type RemoveAMeetForStreamMutationVariables = Exact<{
  meetId: Scalars["String"]["input"];
}>;

export type RemoveAMeetForStreamMutation = {
  __typename?: "Mutation";
  removeAMeetForStream: string;
};

export type GetAScheduleMeetupInviteListQueryVariables = Exact<{
  meetId: Scalars["String"]["input"];
}>;

export type GetAScheduleMeetupInviteListQuery = {
  __typename?: "Query";
  getAMeetInfo: {
    __typename?: "BasicMeetup";
    _id?: string | null;
    meetId?: string | null;
    meetupType?: MeetupTypeEnum | null;
    scheduleMeetMembers?: Array<{
      __typename?: "ScheduleMessageMemberType";
      email?: string | null;
      meetingJoinStatus?: MeetingJoinStatusEnum | null;
      messageSeen?: boolean | null;
      createdAt?: any | null;
      userId?: {
        __typename?: "UserProfile";
        _id: string;
        email?: string | null;
        description?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        image?: string | null;
        displayName: string;
        role?: RoleType | null;
      } | null;
    }> | null;
    scheduleMemberAcceptanceChart?: {
      __typename?: "ScheduleMemberAcceptanceChart";
      MAYBE: number;
      NO: number;
      WAITING: number;
      YES: number;
      invited: number;
    } | null;
  };
};

export type CreateMeetInviteMutationVariables = Exact<{
  input: CreateMeetInviteInput;
}>;

export type CreateMeetInviteMutation = {
  __typename?: "Mutation";
  createMeetInvite: {
    __typename?: "BasicMeetup";
    _id?: string | null;
    slug?: string | null;
    meetId?: string | null;
    scheduleMeetMembers?: Array<{
      __typename?: "ScheduleMessageMemberType";
      email?: string | null;
      meetingJoinStatus?: MeetingJoinStatusEnum | null;
      messageSeen?: boolean | null;
      createdAt?: any | null;
      userId?: {
        __typename?: "UserProfile";
        _id: string;
        email?: string | null;
        description?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        image?: string | null;
        displayName: string;
        role?: RoleType | null;
      } | null;
    }> | null;
    scheduleMemberAcceptanceChart?: {
      __typename?: "ScheduleMemberAcceptanceChart";
      invited: number;
      YES: number;
      NO: number;
      MAYBE: number;
    } | null;
  };
};

export type GetAMeetInfoGlobalQueryVariables = Exact<{
  input: MeetInfoGlobalInput;
}>;

export type GetAMeetInfoGlobalQuery = {
  __typename?: "Query";
  getAMeetInfoGlobal: {
    __typename?: "BasicMeetup";
    description?: string | null;
    name?: string | null;
    scheduleMeetMembers?: Array<{
      __typename?: "ScheduleMessageMemberType";
      meetingJoinStatus?: MeetingJoinStatusEnum | null;
      userId?: {
        __typename?: "UserProfile";
        _id: string;
        email?: string | null;
      } | null;
    }> | null;
  };
};

export type UpdateUserMeetingJoinStatusMutationVariables = Exact<{
  input: MeetInfoGlobalInput;
}>;

export type UpdateUserMeetingJoinStatusMutation = {
  __typename?: "Mutation";
  updateUserMeetingJoinStatus: {
    __typename?: "BasicMeetup";
    scheduleMeetMembers?: Array<{
      __typename?: "ScheduleMessageMemberType";
      meetingJoinStatus?: MeetingJoinStatusEnum | null;
    }> | null;
  };
};

export type UpdateFirstNameLastNameOfMeetGuestMutationVariables = Exact<{
  input: UpdateFirstNameLastNameOfMeetGuest;
}>;

export type UpdateFirstNameLastNameOfMeetGuestMutation = {
  __typename?: "Mutation";
  updateFirstNameLastNameOfMeetGuest: {
    __typename?: "BasicMeetup";
    _id?: string | null;
  };
};

export type GetAMeetInfoByCodeQueryVariables = Exact<{
  code: Scalars["String"]["input"];
}>;

export type GetAMeetInfoByCodeQuery = {
  __typename?: "Query";
  getAMeetInfoByCode: {
    __typename?: "BasicMeetup";
    url?: string | null;
    meetId?: string | null;
    description?: string | null;
    _id?: string | null;
    name?: string | null;
  };
};

export type GetMeetUpListQueryVariables = Exact<{
  input: GetMeetUpsInput;
}>;

export type GetMeetUpListQuery = {
  __typename?: "Query";
  getMeetUpList: Array<{
    __typename?: "BasicMeetup";
    _id?: string | null;
    meetId?: string | null;
    startedTime?: any | null;
    description?: string | null;
    name?: string | null;
    meetupType?: MeetupTypeEnum | null;
    meetStatus?: MeetStatusEnum | null;
    meetNowEndTime?: any | null;
    slug?: string | null;
    createdAt?: any | null;
    messageId?: string | null;
    participants?: Array<{
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    }> | null;
  }>;
};

export type MentionFragment = {
  __typename?: "MentionedMessages";
  _id?: string | null;
  content?: string | null;
  space?: string | null;
  targetUserId?: string | null;
  createdAt?: any | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    image?: string | null;
  } | null;
  spaceInfo?: { __typename?: "BasicSpace"; name: string } | null;
};

export type MentionsQueryVariables = Exact<{
  input: MentionsQueryInput;
}>;

export type MentionsQuery = {
  __typename?: "Query";
  listMentions: {
    __typename?: "MentionedMessagesList";
    items: Array<{
      __typename?: "MentionedMessages";
      _id?: string | null;
      content?: string | null;
      space?: string | null;
      targetUserId?: string | null;
      createdAt?: any | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        image?: string | null;
      } | null;
      spaceInfo?: { __typename?: "BasicSpace"; name: string } | null;
    }>;
  };
};

export type GetUserMentionListQueryVariables = Exact<{
  input: MentionListFilter;
}>;

export type GetUserMentionListQuery = {
  __typename?: "Query";
  getUserMentionList: Array<{
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
    image?: string | null;
  }>;
};

export type OnMentionSubscriptionVariables = Exact<{
  space: Scalars["String"]["input"];
  targetUserId: Scalars["String"]["input"];
}>;

export type OnMentionSubscription = {
  __typename?: "Subscription";
  onCreateMessageMentioned: {
    __typename?: "MentionedMessages";
    _id?: string | null;
    content?: string | null;
    space?: string | null;
    targetUserId?: string | null;
    createdAt?: any | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      image?: string | null;
    } | null;
    spaceInfo?: { __typename?: "BasicSpace"; name: string } | null;
  };
};

export type GetSpaceMuteStatusQueryVariables = Exact<{
  input: LeaveASpaceInput;
}>;

export type GetSpaceMuteStatusQuery = {
  __typename?: "Query";
  getSpaceMuteStatus: boolean;
};

export type MuteASpaceMutationVariables = Exact<{
  input: LeaveASpaceInput;
}>;

export type MuteASpaceMutation = {
  __typename?: "Mutation";
  muteASpace: boolean;
};

export type LeaveASpaceMutationVariables = Exact<{
  input: LeaveASpaceInput;
}>;

export type LeaveASpaceMutation = {
  __typename?: "Mutation";
  leaveASpace: string;
};

export type GetMuteStatusQueryVariables = Exact<{ [key: string]: never }>;

export type GetMuteStatusQuery = {
  __typename?: "Query";
  getMuteStatus: {
    __typename?: "MuteStatus";
    mutedRoomList: Array<string>;
    mutedSpaceList: Array<string>;
    unMutedBlogList: Array<string>;
    unMutedMediaList: Array<string>;
    muteUserList: Array<string>;
    mutedRoomsWithSpace: Array<{
      __typename?: "RoomsWithSpace";
      room: string;
      space: string;
    }>;
  };
};

export type GetMediaMuteStatusQueryVariables = Exact<{
  mediaId: Scalars["String"]["input"];
}>;

export type GetMediaMuteStatusQuery = {
  __typename?: "Query";
  getMediaMuteStatus: boolean;
};

export type ToggleMuteStatusForAMediaMutationVariables = Exact<{
  toggleMuteStatusForAMediaMediaId2: Scalars["String"]["input"];
}>;

export type ToggleMuteStatusForAMediaMutation = {
  __typename?: "Mutation";
  toggleMuteStatusForAMedia: boolean;
};

export type GetBlogMuteStatusQueryVariables = Exact<{
  blogId: Scalars["String"]["input"];
}>;

export type GetBlogMuteStatusQuery = {
  __typename?: "Query";
  getBlogMuteStatus: boolean;
};

export type ToggleMuteStatusForABlogMutationVariables = Exact<{
  toggleMuteStatusForABlogBlogId2: Scalars["String"]["input"];
}>;

export type ToggleMuteStatusForABlogMutation = {
  __typename?: "Mutation";
  toggleMuteStatusForABlog: boolean;
};

export type GetUserMuteStatusQueryVariables = Exact<{
  userId: Scalars["String"]["input"];
}>;

export type GetUserMuteStatusQuery = {
  __typename?: "Query";
  getUserMuteStatus: boolean;
};

export type MuteAUserMutationVariables = Exact<{
  userId: Scalars["String"]["input"];
}>;

export type MuteAUserMutation = { __typename?: "Mutation"; muteAUser: boolean };

export type NotificationFragment = {
  __typename?: "Notification";
  tenant?: string | null;
  space?: string | null;
  userId?: string | null;
  type?: NotificationType | null;
  meetups?: number | null;
  rooms?: number | null;
  participants?: number | null;
  saved?: number | null;
  mentions?: number | null;
  messages?: number | null;
  apps?: number | null;
  contents?: number | null;
  blogs?: number | null;
};

export type NotificationsQueryVariables = Exact<{
  input: NotificationInput;
}>;

export type NotificationsQuery = {
  __typename?: "Query";
  listNotification: {
    __typename?: "Notification";
    tenant?: string | null;
    space?: string | null;
    userId?: string | null;
    type?: NotificationType | null;
    meetups?: number | null;
    rooms?: number | null;
    participants?: number | null;
    saved?: number | null;
    mentions?: number | null;
    messages?: number | null;
    apps?: number | null;
    contents?: number | null;
    blogs?: number | null;
  };
};

export type OnNotificationSubscriptionVariables = Exact<{
  space: Scalars["String"]["input"];
  type: NotificationType;
  userId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type OnNotificationSubscription = {
  __typename?: "Subscription";
  onCreateMessageNotification: {
    __typename?: "Notification";
    tenant?: string | null;
    space?: string | null;
    userId?: string | null;
    type?: NotificationType | null;
    meetups?: number | null;
    rooms?: number | null;
    participants?: number | null;
    saved?: number | null;
    mentions?: number | null;
    messages?: number | null;
    apps?: number | null;
    contents?: number | null;
    blogs?: number | null;
  };
};

export type StatusQueryVariables = Exact<{ [key: string]: never }>;

export type StatusQuery = {
  __typename?: "Query";
  getUsersStatus?: { __typename?: "UsersActiveStatus"; users: string } | null;
};

export type SetUserStatusMutationVariables = Exact<{
  status: Scalars["Boolean"]["input"];
}>;

export type SetUserStatusMutation = {
  __typename?: "Mutation";
  updateUserStatus?: {
    __typename?: "UserOnlineStatus";
    userId?: string | null;
  } | null;
};

export type OnUserActivitySubscriptionVariables = Exact<{
  tenantId: Scalars["String"]["input"];
}>;

export type OnUserActivitySubscription = {
  __typename?: "Subscription";
  onUpdateUserStatus: {
    __typename?: "UserOnlineStatus";
    userId?: string | null;
    online?: boolean | null;
  };
};

export type GetAllMembersQueryVariables = Exact<{
  spaceId: Scalars["String"]["input"];
  page: Scalars["Float"]["input"];
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  chatId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type GetAllMembersQuery = {
  __typename?: "Query";
  getAllMembersOfASpace: {
    __typename?: "UsersWithPagination";
    total: number;
    users: Array<{
      __typename?: "MemberFacilitator";
      roleType: RoleType;
      postCount?: number | null;
      member: {
        __typename?: "Member";
        _id: string;
        image?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        email: string;
        displayName?: string | null;
        phoneNumber?: string | null;
        location?: string | null;
        timeZone?: string | null;
        createdAt?: any | null;
      };
    }>;
  };
};

export type MembersQueryVariables = Exact<{
  input: GetAllMembersOfASpaceInput;
}>;

export type MembersQuery = {
  __typename?: "Query";
  getAllUsers: {
    __typename?: "UsersWithPagination";
    total: number;
    users: Array<{
      __typename?: "MemberFacilitator";
      member: {
        __typename?: "Member";
        _id: string;
        image?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        email: string;
        displayName?: string | null;
        location?: string | null;
        timeZone?: string | null;
        phoneNumber?: string | null;
        createdAt?: any | null;
        role?: RoleType | null;
      };
    }>;
  };
};

export type UserMessagesQueryVariables = Exact<{
  space: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  user?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type UserMessagesQuery = {
  __typename?: "Query";
  listSingleUserMessages: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    prevToken?: string | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      isPrivate?: boolean | null;
      receiverId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      replies?: Array<{
        __typename?: "Message";
        _id?: string | null;
        space?: string | null;
        content?: string | null;
        createdAt?: any | null;
        mediaId?: string | null;
        blogId?: string | null;
        senderId?: string | null;
        chatId?: string | null;
        isPrivate?: boolean | null;
        receiverId?: string | null;
        parentId?: string | null;
        isPinned?: boolean | null;
        totalReplies?: number | null;
        tenantId?: string | null;
        privateMessageReceivers?: Array<{
          __typename?: "UserProfile";
          _id: string;
        }> | null;
        senderInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
        receiverInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
        files?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        links?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        spaceInfo?: {
          __typename?: "BasicSpace";
          slug: string;
          name: string;
          spaceType: string;
        } | null;
        roomInfo?: {
          __typename?: "BasicRoom";
          name: string;
          slug: string;
        } | null;
        meetInfo?: {
          __typename?: "BasicMeetup";
          meetId?: string | null;
          startedTime?: any | null;
          description?: string | null;
          name?: string | null;
          meetupType?: MeetupTypeEnum | null;
          meetStatus?: MeetStatusEnum | null;
          meetNowEndTime?: any | null;
          slug?: string | null;
          createdAt?: any | null;
          _id?: string | null;
          participants?: Array<{
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            image?: string | null;
            lastName?: string | null;
          }> | null;
        } | null;
        replySiblingParentId?: {
          __typename?: "Message";
          senderInfo?: {
            __typename?: "UserProfile";
            displayName: string;
            firstName?: string | null;
            lastName?: string | null;
            isInMeet?: boolean | null;
          } | null;
        } | null;
        emojis?: Array<{
          __typename?: "Emoji";
          name: string;
          emoji: string;
          emojiCode: string;
          image: string;
          skinTone: string;
          userList?: Array<{
            __typename?: "EmojiUserList";
            userId: {
              __typename?: "Member";
              _id: string;
              displayName?: string | null;
              firstName?: string | null;
              lastName?: string | null;
            };
          }> | null;
        }> | null;
        blogInfo?: {
          __typename?: "BasicSpaceBlog";
          _id: string;
          title: string;
        } | null;
        archiveInfo?: {
          __typename?: "BasicSpaceArchive";
          _id: string;
          archiveName: string;
        } | null;
        mediaInfo?: {
          __typename?: "BasicMediaDataType";
          _id: string;
          name: string;
        } | null;
        chatInfo?: {
          __typename?: "ChatInfo";
          _id: string;
          chatUserName?: string | null;
        } | null;
        inheritance?: {
          __typename?: "MessageInheritance";
          source: string;
          link: string;
          breadcrumb: string;
        } | null;
      }> | null;
      privateMessageReceivers?: Array<{
        __typename?: "UserProfile";
        _id: string;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
      receiverInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      blogInfo?: {
        __typename?: "BasicSpaceBlog";
        _id: string;
        title: string;
      } | null;
      archiveInfo?: {
        __typename?: "BasicSpaceArchive";
        _id: string;
        archiveName: string;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        _id: string;
        chatUserName?: string | null;
      } | null;
      inheritance?: {
        __typename?: "MessageInheritance";
        source: string;
        link: string;
        breadcrumb: string;
      } | null;
    }>;
  };
};

export type RequestsQueryVariables = Exact<{
  input: GetInviteInfoInput;
}>;

export type RequestsQuery = {
  __typename?: "Query";
  getInviteInfo: {
    __typename?: "InviteListWithTotal";
    total?: number | null;
    invites: Array<{
      __typename?: "Invite";
      createdAt?: any | null;
      role?: string | null;
      inviteType: InviteType;
      status: string;
      seen?: boolean | null;
      id?: string | null;
      userId: {
        __typename?: "UserProfile";
        firstName?: string | null;
        lastName?: string | null;
        displayName: string;
        _id: string;
      };
      spaceId?: {
        __typename?: "BasicSpace";
        _id: string;
        name: string;
        slug: string;
        spaceType: string;
      } | null;
      roomId?: {
        __typename?: "BasicRoom";
        _id?: string | null;
        name: string;
        slug: string;
      } | null;
      mediaVersion?: {
        __typename?: "MediaVersion";
        _id: string;
        mediaInfo?: {
          __typename?: "MediaDataType";
          _id: string;
          name: string;
        } | null;
      } | null;
      shelfVersion?: {
        __typename?: "ShelfVersion";
        _id: string;
        archiveInfo: {
          __typename?: "SimpleSpaceArchive";
          archiveName: string;
          _id: string;
        };
      } | null;
    }>;
  };
};

export type RoomFragment = {
  __typename?: "SpaceRoomPopulated";
  _id: string;
  name: string;
  slug: string;
  description?: string | null;
  discoveryImage?: string | null;
  participantCount?: number | null;
  accessStatus?: InviteStatusType | null;
  spaceId?: {
    __typename?: "BasicSpace";
    slug: string;
    spaceType: string;
  } | null;
  roomImage?: {
    __typename?: "ImageWithHash";
    hash?: string | null;
    url?: string | null;
  } | null;
  hubSettingInfo?: {
    __typename?: "HubSettingPopulated";
    settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
  } | null;
};

export type GetAllRoomsQueryVariables = Exact<{
  input: GetAllSpaceRoomInput;
}>;

export type GetAllRoomsQuery = {
  __typename?: "Query";
  getAllSpaceRooms: Array<{
    __typename?: "SpaceRoomPopulated";
    _id: string;
    name: string;
    slug: string;
    description?: string | null;
    discoveryImage?: string | null;
    participantCount?: number | null;
    accessStatus?: InviteStatusType | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
    } | null;
    roomImage?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
    hubSettingInfo?: {
      __typename?: "HubSettingPopulated";
      settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
    } | null;
  }>;
};

export type GetSpaceRoomByIdQueryVariables = Exact<{
  input: GetSpaceRoomByIdInput;
}>;

export type GetSpaceRoomByIdQuery = {
  __typename?: "Query";
  getSpaceRoomById: {
    __typename?: "SpaceRoomPopulated";
    _id: string;
    name: string;
    slug: string;
    description?: string | null;
    discoveryImage?: string | null;
    participantCount?: number | null;
    accessStatus?: InviteStatusType | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
    } | null;
    roomImage?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
    hubSettingInfo?: {
      __typename?: "HubSettingPopulated";
      settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
    } | null;
  };
};

export type EditASpaceRoomMutationVariables = Exact<{
  input: EditSpaceRoom;
}>;

export type EditASpaceRoomMutation = {
  __typename?: "Mutation";
  editASpaceRoom: {
    __typename?: "SpaceRoomPopulated";
    _id: string;
    name: string;
    slug: string;
    description?: string | null;
    discoveryImage?: string | null;
    participantCount?: number | null;
    accessStatus?: InviteStatusType | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
    } | null;
    roomImage?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
    hubSettingInfo?: {
      __typename?: "HubSettingPopulated";
      settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
    } | null;
  };
};

export type GetARoomParticipantsQueryVariables = Exact<{
  input: GetSpaceRoomByIdInput;
}>;

export type GetARoomParticipantsQuery = {
  __typename?: "Query";
  getSpaceRoomById: {
    __typename?: "SpaceRoomPopulated";
    members: Array<{
      __typename?: "MemberFacilitator";
      email?: string | null;
      roleType: RoleType;
      timeZone?: string | null;
      userId: {
        __typename?: "Member";
        displayName?: string | null;
        email: string;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
        location?: string | null;
        phoneNumber?: string | null;
        role?: RoleType | null;
        timeZone?: string | null;
      };
    }>;
  };
};

export type CreateRoomMutationVariables = Exact<{
  data: CreateNewSpaceRoom;
}>;

export type CreateRoomMutation = {
  __typename?: "Mutation";
  createNewSpaceRoom: {
    __typename?: "SpaceRoomPopulated";
    _id: string;
    name: string;
    slug: string;
    description?: string | null;
    discoveryImage?: string | null;
    participantCount?: number | null;
    accessStatus?: InviteStatusType | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
    } | null;
    roomImage?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
    hubSettingInfo?: {
      __typename?: "HubSettingPopulated";
      settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
    } | null;
  };
};

export type DeleteSpaceRoomMutationVariables = Exact<{
  input: GetSpaceRoomByIdInput;
}>;

export type DeleteSpaceRoomMutation = {
  __typename?: "Mutation";
  deleteSpaceRoom: string;
};

export type TogglePinMessageMutationVariables = Exact<{
  messageId: Scalars["String"]["input"];
}>;

export type TogglePinMessageMutation = {
  __typename?: "Mutation";
  togglePinMessage: boolean;
};

export type SavedMessagesQueryVariables = Exact<{
  input: PinQueryInput;
}>;

export type SavedMessagesQuery = {
  __typename?: "Query";
  listPinMessages: {
    __typename?: "PinMessageList";
    nextToken?: string | null;
    items: Array<{
      __typename?: "PinMessages";
      _id?: string | null;
      content?: string | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        image?: string | null;
      } | null;
    }>;
  };
};

export type ShelfDetailFragment = {
  __typename?: "SimpleSpaceArchive";
  _id: string;
  archiveName: string;
  description: string;
  files?: Array<string> | null;
};

export type ShelfFragment = {
  __typename?: "ShelfVersion";
  _id: string;
  accessStatus?: InviteStatusType | null;
  hasAccess?: boolean | null;
  settings: {
    __typename?: "ArchiveSettingData";
    archiveAccess?: SpaceAccessEnum | null;
  };
  groupIds?: Array<{
    __typename?: "BasicGroup";
    _id?: string | null;
    groupName?: string | null;
    slug?: string | null;
  }> | null;
  archiveInfo: {
    __typename?: "SimpleSpaceArchive";
    _id: string;
    archiveName: string;
    description: string;
    files?: Array<string> | null;
  };
};

export type MediaContentFragment = {
  __typename?: "MediaDataType";
  _id: string;
  name: string;
  description?: string | null;
  url: string;
  type?: string | null;
  image: string;
  mediaType: MediaTypeEnum;
  hash?: string | null;
  thumbnail?: string | null;
  downloadUrl?: string | null;
  location?: string | null;
  size?: string | null;
  customThumbnail?: string | null;
  linkType?: LinkTypeEnum | null;
  blogId?: string | null;
  averageRatings?: number | null;
  myRating?: number | null;
  ratingsCount?: number | null;
  totalRatings?: number | null;
  tags?: Array<string> | null;
  createdAt?: string | null;
  modifiedAt?: string | null;
  audioMetaData?: {
    __typename?: "AudioMetaData";
    duration?: string | null;
  } | null;
  videoMetaData?: {
    __typename?: "VideoMetaData";
    duration?: string | null;
  } | null;
  linkMetaData?: {
    __typename?: "LinkMetaData";
    canEmbed?: boolean | null;
    platform?: {
      __typename?: "Platform";
      name?: string | null;
      favicon?: string | null;
    } | null;
  } | null;
  platform?: {
    __typename?: "Platform";
    favicon?: string | null;
    name?: string | null;
  } | null;
  pricing?: {
    __typename?: "PricingType";
    cost: number;
    currency: string;
    discount: string;
  } | null;
  spaceInfo?: {
    __typename?: "BasicSpace";
    name: string;
    slug: string;
    spaceType: string;
    _id: string;
  } | null;
  roomInfo?: {
    __typename?: "BasicRoom";
    slug: string;
    _id?: string | null;
  } | null;
  senderInfo?: {
    __typename?: "Member";
    image?: string | null;
    displayName?: string | null;
    firstName?: string | null;
    lastName?: string | null;
    _id: string;
  } | null;
};

export type MediaWithVersionFragment = {
  __typename?: "MediaVersion";
  _id: string;
  access?: SpaceAccessEnum | null;
  accessStatus?: InviteStatusType | null;
  groupIds?: Array<{
    __typename?: "BasicGroup";
    _id?: string | null;
    groupName?: string | null;
    slug?: string | null;
  }> | null;
  mediaInfo?: {
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    description?: string | null;
    url: string;
    type?: string | null;
    image: string;
    mediaType: MediaTypeEnum;
    hash?: string | null;
    thumbnail?: string | null;
    downloadUrl?: string | null;
    location?: string | null;
    size?: string | null;
    customThumbnail?: string | null;
    linkType?: LinkTypeEnum | null;
    blogId?: string | null;
    averageRatings?: number | null;
    myRating?: number | null;
    ratingsCount?: number | null;
    totalRatings?: number | null;
    tags?: Array<string> | null;
    createdAt?: string | null;
    modifiedAt?: string | null;
    audioMetaData?: {
      __typename?: "AudioMetaData";
      duration?: string | null;
    } | null;
    videoMetaData?: {
      __typename?: "VideoMetaData";
      duration?: string | null;
    } | null;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
    platform?: {
      __typename?: "Platform";
      favicon?: string | null;
      name?: string | null;
    } | null;
    pricing?: {
      __typename?: "PricingType";
      cost: number;
      currency: string;
      discount: string;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      name: string;
      slug: string;
      spaceType: string;
      _id: string;
    } | null;
    roomInfo?: {
      __typename?: "BasicRoom";
      slug: string;
      _id?: string | null;
    } | null;
    senderInfo?: {
      __typename?: "Member";
      image?: string | null;
      displayName?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      _id: string;
    } | null;
  } | null;
};

export type CreateArchiveMutationVariables = Exact<{
  data: CreateNewSpaceArchive;
}>;

export type CreateArchiveMutation = {
  __typename?: "Mutation";
  createNewSpaceArchive: {
    __typename?: "ShelfVersion";
    _id: string;
    accessStatus?: InviteStatusType | null;
    hasAccess?: boolean | null;
    settings: {
      __typename?: "ArchiveSettingData";
      archiveAccess?: SpaceAccessEnum | null;
    };
    groupIds?: Array<{
      __typename?: "BasicGroup";
      _id?: string | null;
      groupName?: string | null;
      slug?: string | null;
    }> | null;
    archiveInfo: {
      __typename?: "SimpleSpaceArchive";
      _id: string;
      archiveName: string;
      description: string;
      files?: Array<string> | null;
    };
  };
};

export type EditShelfMutationVariables = Exact<{
  input: EditSpaceArchive;
}>;

export type EditShelfMutation = {
  __typename?: "Mutation";
  editSpaceArchive: {
    __typename?: "ShelfVersion";
    _id: string;
    accessStatus?: InviteStatusType | null;
    hasAccess?: boolean | null;
    settings: {
      __typename?: "ArchiveSettingData";
      archiveAccess?: SpaceAccessEnum | null;
    };
    groupIds?: Array<{
      __typename?: "BasicGroup";
      _id?: string | null;
      groupName?: string | null;
      slug?: string | null;
    }> | null;
    archiveInfo: {
      __typename?: "SimpleSpaceArchive";
      _id: string;
      archiveName: string;
      description: string;
      files?: Array<string> | null;
    };
  };
};

export type DeleteShelfMutationVariables = Exact<{
  input: DeleteSpaceArchiveInput;
}>;

export type DeleteShelfMutation = {
  __typename?: "Mutation";
  deleteSpaceArchive: string;
};

export type GetArchivesQueryVariables = Exact<{
  input: GetAllSpaceBlogInput;
}>;

export type GetArchivesQuery = {
  __typename?: "Query";
  getAllSpaceArchives: Array<{
    __typename?: "ShelfVersion";
    _id: string;
    accessStatus?: InviteStatusType | null;
    hasAccess?: boolean | null;
    settings: {
      __typename?: "ArchiveSettingData";
      archiveAccess?: SpaceAccessEnum | null;
    };
    groupIds?: Array<{
      __typename?: "BasicGroup";
      _id?: string | null;
      groupName?: string | null;
      slug?: string | null;
    }> | null;
    archiveInfo: {
      __typename?: "SimpleSpaceArchive";
      _id: string;
      archiveName: string;
      description: string;
      files?: Array<string> | null;
    };
  }>;
};

export type GetArchiveQueryVariables = Exact<{
  archiveId: Scalars["ID"]["input"];
}>;

export type GetArchiveQuery = {
  __typename?: "Query";
  getASpaceArchiveById: {
    __typename?: "ShelfVersion";
    _id: string;
    accessStatus?: InviteStatusType | null;
    hasAccess?: boolean | null;
    settings: {
      __typename?: "ArchiveSettingData";
      archiveAccess?: SpaceAccessEnum | null;
    };
    groupIds?: Array<{
      __typename?: "BasicGroup";
      _id?: string | null;
      groupName?: string | null;
      slug?: string | null;
    }> | null;
    archiveInfo: {
      __typename?: "SimpleSpaceArchive";
      _id: string;
      archiveName: string;
      description: string;
      files?: Array<string> | null;
    };
  };
};

export type ShelfContentQueryVariables = Exact<{
  limit: Scalars["Float"]["input"];
  archiveId: Scalars["String"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  mediaType?: InputMaybe<MediaTypeEnum>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  fileType?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
  tags?: InputMaybe<
    Array<Scalars["String"]["input"]> | Scalars["String"]["input"]
  >;
}>;

export type ShelfContentQuery = {
  __typename?: "Query";
  getAllMediaDataByArchiveId: {
    __typename?: "MediaVersionTypesWithNextToken";
    nextToken?: string | null;
    total?: number | null;
    mediaData: Array<{
      __typename?: "MediaVersion";
      _id: string;
      access?: SpaceAccessEnum | null;
      accessStatus?: InviteStatusType | null;
      groupIds?: Array<{
        __typename?: "BasicGroup";
        _id?: string | null;
        groupName?: string | null;
        slug?: string | null;
      }> | null;
      mediaInfo?: {
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        description?: string | null;
        url: string;
        type?: string | null;
        image: string;
        mediaType: MediaTypeEnum;
        hash?: string | null;
        thumbnail?: string | null;
        downloadUrl?: string | null;
        location?: string | null;
        size?: string | null;
        customThumbnail?: string | null;
        linkType?: LinkTypeEnum | null;
        blogId?: string | null;
        averageRatings?: number | null;
        myRating?: number | null;
        ratingsCount?: number | null;
        totalRatings?: number | null;
        tags?: Array<string> | null;
        createdAt?: string | null;
        modifiedAt?: string | null;
        audioMetaData?: {
          __typename?: "AudioMetaData";
          duration?: string | null;
        } | null;
        videoMetaData?: {
          __typename?: "VideoMetaData";
          duration?: string | null;
        } | null;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
        platform?: {
          __typename?: "Platform";
          favicon?: string | null;
          name?: string | null;
        } | null;
        pricing?: {
          __typename?: "PricingType";
          cost: number;
          currency: string;
          discount: string;
        } | null;
        spaceInfo?: {
          __typename?: "BasicSpace";
          name: string;
          slug: string;
          spaceType: string;
          _id: string;
        } | null;
        roomInfo?: {
          __typename?: "BasicRoom";
          slug: string;
          _id?: string | null;
        } | null;
        senderInfo?: {
          __typename?: "Member";
          image?: string | null;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
          _id: string;
        } | null;
      } | null;
    }>;
  };
};

export type AddOrRemoveContentsToASpaceArchiveMutationVariables = Exact<{
  input: AddOrRemoveBlogsToASpaceArchiveInput;
}>;

export type AddOrRemoveContentsToASpaceArchiveMutation = {
  __typename?: "Mutation";
  addOrRemoveContentsToASpaceArchive: string;
};

export type CreateNewMediaDataMutationVariables = Exact<{
  input: NewMediaDataInput;
}>;

export type CreateNewMediaDataMutation = {
  __typename?: "Mutation";
  createNewMediaData: {
    __typename?: "MediaVersionTypesWithNextToken";
    mediaData: Array<{
      __typename?: "MediaVersion";
      _id: string;
      access?: SpaceAccessEnum | null;
      accessStatus?: InviteStatusType | null;
      groupIds?: Array<{
        __typename?: "BasicGroup";
        _id?: string | null;
        groupName?: string | null;
        slug?: string | null;
      }> | null;
      mediaInfo?: {
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        description?: string | null;
        url: string;
        type?: string | null;
        image: string;
        mediaType: MediaTypeEnum;
        hash?: string | null;
        thumbnail?: string | null;
        downloadUrl?: string | null;
        location?: string | null;
        size?: string | null;
        customThumbnail?: string | null;
        linkType?: LinkTypeEnum | null;
        blogId?: string | null;
        averageRatings?: number | null;
        myRating?: number | null;
        ratingsCount?: number | null;
        totalRatings?: number | null;
        tags?: Array<string> | null;
        createdAt?: string | null;
        modifiedAt?: string | null;
        audioMetaData?: {
          __typename?: "AudioMetaData";
          duration?: string | null;
        } | null;
        videoMetaData?: {
          __typename?: "VideoMetaData";
          duration?: string | null;
        } | null;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
        platform?: {
          __typename?: "Platform";
          favicon?: string | null;
          name?: string | null;
        } | null;
        pricing?: {
          __typename?: "PricingType";
          cost: number;
          currency: string;
          discount: string;
        } | null;
        spaceInfo?: {
          __typename?: "BasicSpace";
          name: string;
          slug: string;
          spaceType: string;
          _id: string;
        } | null;
        roomInfo?: {
          __typename?: "BasicRoom";
          slug: string;
          _id?: string | null;
        } | null;
        senderInfo?: {
          __typename?: "Member";
          image?: string | null;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
          _id: string;
        } | null;
      } | null;
    }>;
  };
};

export type EditAMediaDataMutationVariables = Exact<{
  input: EditMediaFileInput;
}>;

export type EditAMediaDataMutation = {
  __typename?: "Mutation";
  editAMediaData: {
    __typename?: "MediaVersion";
    _id: string;
    access?: SpaceAccessEnum | null;
    accessStatus?: InviteStatusType | null;
    groupIds?: Array<{
      __typename?: "BasicGroup";
      _id?: string | null;
      groupName?: string | null;
      slug?: string | null;
    }> | null;
    mediaInfo?: {
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      description?: string | null;
      url: string;
      type?: string | null;
      image: string;
      mediaType: MediaTypeEnum;
      hash?: string | null;
      thumbnail?: string | null;
      downloadUrl?: string | null;
      location?: string | null;
      size?: string | null;
      customThumbnail?: string | null;
      linkType?: LinkTypeEnum | null;
      blogId?: string | null;
      averageRatings?: number | null;
      myRating?: number | null;
      ratingsCount?: number | null;
      totalRatings?: number | null;
      tags?: Array<string> | null;
      createdAt?: string | null;
      modifiedAt?: string | null;
      audioMetaData?: {
        __typename?: "AudioMetaData";
        duration?: string | null;
      } | null;
      videoMetaData?: {
        __typename?: "VideoMetaData";
        duration?: string | null;
      } | null;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      platform?: {
        __typename?: "Platform";
        favicon?: string | null;
        name?: string | null;
      } | null;
      pricing?: {
        __typename?: "PricingType";
        cost: number;
        currency: string;
        discount: string;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        name: string;
        slug: string;
        spaceType: string;
        _id: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        slug: string;
        _id?: string | null;
      } | null;
      senderInfo?: {
        __typename?: "Member";
        image?: string | null;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        _id: string;
      } | null;
    } | null;
  };
};

export type DeleteMediaMutationVariables = Exact<{
  input: RemoveAVersionFromShelfInput;
}>;

export type DeleteMediaMutation = {
  __typename?: "Mutation";
  removeAVersionFromShelf: string;
};

export type LinkPreviewQueryVariables = Exact<{
  link?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type LinkPreviewQuery = {
  __typename?: "Query";
  linkPreview: {
    __typename?: "UrlMetaData";
    _id?: string | null;
    link: string;
    description?: string | null;
    image: string;
    url: string;
    canEmbed?: boolean | null;
    linkType?: LinkTypeEnum | null;
    title: string;
    platform?: {
      __typename?: "Platform";
      name?: string | null;
      favicon?: string | null;
    } | null;
  };
};

export type MediaVersionQueryVariables = Exact<{
  mediaVersionId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type MediaVersionQuery = {
  __typename?: "Query";
  getAMediaVersionData: {
    __typename?: "MediaVersion";
    _id: string;
    access?: SpaceAccessEnum | null;
    accessStatus?: InviteStatusType | null;
    groupIds?: Array<{
      __typename?: "BasicGroup";
      _id?: string | null;
      groupName?: string | null;
      slug?: string | null;
    }> | null;
    mediaInfo?: {
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      description?: string | null;
      url: string;
      type?: string | null;
      image: string;
      mediaType: MediaTypeEnum;
      hash?: string | null;
      thumbnail?: string | null;
      downloadUrl?: string | null;
      location?: string | null;
      size?: string | null;
      customThumbnail?: string | null;
      linkType?: LinkTypeEnum | null;
      blogId?: string | null;
      averageRatings?: number | null;
      myRating?: number | null;
      ratingsCount?: number | null;
      totalRatings?: number | null;
      tags?: Array<string> | null;
      createdAt?: string | null;
      modifiedAt?: string | null;
      audioMetaData?: {
        __typename?: "AudioMetaData";
        duration?: string | null;
      } | null;
      videoMetaData?: {
        __typename?: "VideoMetaData";
        duration?: string | null;
      } | null;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      platform?: {
        __typename?: "Platform";
        favicon?: string | null;
        name?: string | null;
      } | null;
      pricing?: {
        __typename?: "PricingType";
        cost: number;
        currency: string;
        discount: string;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        name: string;
        slug: string;
        spaceType: string;
        _id: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        slug: string;
        _id?: string | null;
      } | null;
      senderInfo?: {
        __typename?: "Member";
        image?: string | null;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        _id: string;
      } | null;
    } | null;
  };
};

export type GetAMediaDataQueryVariables = Exact<{
  mediaId: Scalars["String"]["input"];
}>;

export type GetAMediaDataQuery = {
  __typename?: "Query";
  getAMediaData: {
    __typename?: "MediaDataType";
    _id: string;
    createdAt?: string | null;
    modifiedAt?: string | null;
    averageRatings?: number | null;
    myRating?: number | null;
    ratingsCount?: number | null;
    totalRatings?: number | null;
    access?: SpaceAccessEnum | null;
    description?: string | null;
    name: string;
    url: string;
    type?: string | null;
    image: string;
    mediaType: MediaTypeEnum;
    linkType?: LinkTypeEnum | null;
    blogId?: string | null;
    hash?: string | null;
    thumbnail?: string | null;
    location?: string | null;
    size?: string | null;
    customThumbnail?: string | null;
    tags?: Array<string> | null;
    downloadUrl?: string | null;
    senderInfo?: {
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      image?: string | null;
    } | null;
    groupIds?: Array<{
      __typename?: "BasicGroup";
      _id?: string | null;
      groupName?: string | null;
      slug?: string | null;
    }> | null;
    pricing?: {
      __typename?: "PricingType";
      cost: number;
      currency: string;
      discount: string;
    } | null;
    audioMetaData?: {
      __typename?: "AudioMetaData";
      duration?: string | null;
    } | null;
    videoMetaData?: {
      __typename?: "VideoMetaData";
      duration?: string | null;
    } | null;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
    platform?: {
      __typename?: "Platform";
      favicon?: string | null;
      name?: string | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      name: string;
      slug: string;
      spaceType: string;
      _id: string;
    } | null;
    roomInfo?: {
      __typename?: "BasicRoom";
      slug: string;
      _id?: string | null;
    } | null;
  };
};

export type AddMediaRatingMutationVariables = Exact<{
  input: AddMediaRatingInput;
}>;

export type AddMediaRatingMutation = {
  __typename?: "Mutation";
  addMediaRating: {
    __typename?: "MediaRating";
    totalRatings: number;
    ratingsCount: number;
    myRating: number;
    averageRatings: number;
  };
};

export type GetAllMediaTagsForAArchiveQueryVariables = Exact<{
  spaceArchiveId: Scalars["ID"]["input"];
}>;

export type GetAllMediaTagsForAArchiveQuery = {
  __typename?: "Query";
  getAllMediaTagsForAArchive: Array<string>;
};

export type GetAllMembersOfAContentQueryVariables = Exact<{
  input: GetAllMembersOfAContent;
}>;

export type GetAllMembersOfAContentQuery = {
  __typename?: "Query";
  getAllMembersOfAContent: Array<{
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    firstName?: string | null;
    lastName?: string | null;
    email?: string | null;
  }>;
};

export type SpaceFragment = {
  __typename?: "Space";
  _id: string;
  name: string;
  slug: string;
  spaceType: SpaceType;
  banner?: string | null;
  image?: {
    __typename?: "ImageWithHash";
    hash?: string | null;
    url?: string | null;
  } | null;
};

export type SpaceDiscoveryFragment = {
  __typename?: "Space";
  _id: string;
  name: string;
  slug: string;
  spaceType: SpaceType;
  image?: {
    __typename?: "ImageWithHash";
    hash?: string | null;
    url?: string | null;
  } | null;
  hubSettingInfo?: {
    __typename?: "HubSettingPopulated";
    settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
  } | null;
  members: Array<{ __typename?: "MemberFacilitator"; email?: string | null }>;
};

export type SpaceQueryVariables = Exact<{
  spaceId: Scalars["String"]["input"];
}>;

export type SpaceQuery = {
  __typename?: "Query";
  getSpaceById: {
    __typename?: "Space";
    description?: string | null;
    accessStatus?: InviteStatusType | null;
    _id: string;
    name: string;
    slug: string;
    spaceType: SpaceType;
    banner?: string | null;
    hubSettingInfo?: {
      __typename?: "HubSettingPopulated";
      settings: {
        __typename?: "HubSetting";
        spaceAccess: SpaceAccessEnum;
        profileVisibility: {
          __typename?: "ProfileVisibility";
          directMessage: boolean;
          directMeet: boolean;
          location: boolean;
          isTurnedOn: boolean;
          latestPostAndContent: boolean;
        };
        participantAccess: {
          __typename?: "ParticipantAccess";
          creatingRoom: TenantRoleType;
          invitingParticipants: TenantRoleType;
          publishingPosts: TenantRoleType;
          libraryCollection: TenantRoleType;
        };
      };
    } | null;
    meetupSolutions?: {
      __typename?: "MeetupSolutions";
      broadCast: boolean;
      meet: boolean;
      meetings: boolean;
      webinars: boolean;
    } | null;
    image?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
  };
};

export type GlobalSpacesQueryVariables = Exact<{
  input: GetSpaceInput;
}>;

export type GlobalSpacesQuery = {
  __typename?: "Query";
  getAllSpacesGlobal: {
    __typename?: "SpacesWithPagination";
    total: number;
    spaces: Array<{
      __typename?: "Space";
      _id: string;
      name: string;
      slug: string;
      spaceType: SpaceType;
      image?: {
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
      } | null;
      hubSettingInfo?: {
        __typename?: "HubSettingPopulated";
        settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
      } | null;
      members: Array<{
        __typename?: "MemberFacilitator";
        email?: string | null;
      }>;
    }>;
  };
};

export type GlobalUserSpacesQueryVariables = Exact<{
  input: GetSpaceInput;
}>;

export type GlobalUserSpacesQuery = {
  __typename?: "Query";
  getAllSpaces: {
    __typename?: "SpacesWithPagination";
    total: number;
    spaces: Array<{
      __typename?: "Space";
      _id: string;
      name: string;
      slug: string;
      spaceType: SpaceType;
      image?: {
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
      } | null;
      hubSettingInfo?: {
        __typename?: "HubSettingPopulated";
        settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
      } | null;
      members: Array<{
        __typename?: "MemberFacilitator";
        email?: string | null;
      }>;
    }>;
  };
};

export type GetAllRecentSpacesQueryVariables = Exact<{
  input: GetSpaceInput;
}>;

export type GetAllRecentSpacesQuery = {
  __typename?: "Query";
  getAllRecentEntities: {
    __typename?: "EntitiesWithPagination";
    total: number;
    spaces: Array<{
      __typename?: "EntityType";
      _id: string;
      name: string;
      slug: string;
      entityType?: EntityEnum | null;
      spaceType?: string | null;
      memberCount?: number | null;
      image?: {
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
      } | null;
      room?: {
        __typename?: "BasicRoom";
        slug: string;
        name: string;
        _id?: string | null;
      } | null;
      space?: {
        __typename?: "BasicSpace";
        _id: string;
        slug: string;
        name: string;
      } | null;
    }>;
  };
};

export type UpdateLastSpaceAccessMutationVariables = Exact<{
  spaceId: Scalars["String"]["input"];
}>;

export type UpdateLastSpaceAccessMutation = {
  __typename?: "Mutation";
  updateLastSpaceAccess: string;
};

export type MySpacesQueryVariables = Exact<{ [key: string]: never }>;

export type MySpacesQuery = {
  __typename?: "Query";
  getMySpaces: Array<{
    __typename?: "Space";
    _id: string;
    name: string;
    slug: string;
    spaceType: SpaceType;
    banner?: string | null;
    image?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
  }>;
};

export type MySpaceCountQueryVariables = Exact<{ [key: string]: never }>;

export type MySpaceCountQuery = {
  __typename?: "Query";
  getMySpacesCount: number;
};

export type CreateSpaceMutationVariables = Exact<{
  data: CreateNewSpace;
}>;

export type CreateSpaceMutation = {
  __typename?: "Mutation";
  createNewSpace: {
    __typename?: "Space";
    _id: string;
    name: string;
    slug: string;
    spaceType: SpaceType;
    banner?: string | null;
    image?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
  };
};

export type EditSpaceMutationVariables = Exact<{
  data: EditSpace;
}>;

export type EditSpaceMutation = {
  __typename?: "Mutation";
  editASpace: {
    __typename?: "Space";
    _id: string;
    name: string;
    slug: string;
    spaceType: SpaceType;
    banner?: string | null;
    image?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
  };
};

export type RemoveSpaceMutationVariables = Exact<{
  spaceId: Scalars["String"]["input"];
}>;

export type RemoveSpaceMutation = {
  __typename?: "Mutation";
  removeASpace: string;
};

export type JoinSpaceMutationVariables = Exact<{
  spaceId: Scalars["String"]["input"];
}>;

export type JoinSpaceMutation = { __typename?: "Mutation"; joinASpace: string };

export type GetSpaceEmbedQueryVariables = Exact<{
  spaceId: Scalars["String"]["input"];
}>;

export type GetSpaceEmbedQuery = {
  __typename?: "Query";
  getSpaceById: { __typename?: "Space"; _id: string; name: string };
};

export type GetAllSpacesForAdminQueryVariables = Exact<{
  input: GetSpaceInput;
}>;

export type GetAllSpacesForAdminQuery = {
  __typename?: "Query";
  getAllSpacesForAdmin: {
    __typename?: "SpacesWithPagination";
    total: number;
    spaces: Array<{
      __typename?: "Space";
      _id: string;
      name: string;
      slug: string;
      spaceType: SpaceType;
      createdAt: any;
      participantCount?: number | null;
      visitationCount?: number | null;
    }>;
  };
};

export type GetASpaceHubSettingQueryVariables = Exact<{
  input: SpaceHubSettingInput;
}>;

export type GetASpaceHubSettingQuery = {
  __typename?: "Query";
  getASpaceHubSetting: {
    __typename?: "HubSettingPopulated";
    _id: string;
    settings: {
      __typename?: "HubSetting";
      embeddedCode: string;
      link: string;
      spaceAccess: SpaceAccessEnum;
      enablingAddingMembers: boolean;
      participantAccess: {
        __typename?: "ParticipantAccess";
        creatingMeetups: TenantRoleType;
        creatingRoom: TenantRoleType;
        invitingParticipants: TenantRoleType;
        libraryCollection: TenantRoleType;
        publishingPosts: TenantRoleType;
        app: TenantRoleType;
      };
      profileVisibility: {
        __typename?: "ProfileVisibility";
        directMeet: boolean;
        directMessage: boolean;
        isTurnedOn: boolean;
        latestPostAndContent: boolean;
        location: boolean;
      };
    };
  };
};

export type EditAHubSettingMutationVariables = Exact<{
  input: EditAHubSettingInput;
}>;

export type EditAHubSettingMutation = {
  __typename?: "Mutation";
  editAHubSetting: {
    __typename?: "HubSettingPopulated";
    _id: string;
    settings: {
      __typename?: "HubSetting";
      embeddedCode: string;
      link: string;
      spaceAccess: SpaceAccessEnum;
      enablingAddingMembers: boolean;
      participantAccess: {
        __typename?: "ParticipantAccess";
        creatingMeetups: TenantRoleType;
        creatingRoom: TenantRoleType;
        invitingParticipants: TenantRoleType;
        libraryCollection: TenantRoleType;
        publishingPosts: TenantRoleType;
        app: TenantRoleType;
      };
      profileVisibility: {
        __typename?: "ProfileVisibility";
        directMeet: boolean;
        directMessage: boolean;
        isTurnedOn: boolean;
        latestPostAndContent: boolean;
        location: boolean;
      };
    };
  };
};

export type SpaceListFragment = {
  __typename?: "Space";
  _id: string;
  name: string;
  slug: string;
  spaceType: SpaceType;
};

export type MySpaceListQueryVariables = Exact<{ [key: string]: never }>;

export type MySpaceListQuery = {
  __typename?: "Query";
  getMySpaces: Array<{
    __typename?: "Space";
    _id: string;
    name: string;
    slug: string;
    spaceType: SpaceType;
  }>;
};

export type RecommendedSpaceListQueryVariables = Exact<{
  input: GetSpaceInput;
}>;

export type RecommendedSpaceListQuery = {
  __typename?: "Query";
  getAllSpaces: {
    __typename?: "SpacesWithPagination";
    spaces: Array<{
      __typename?: "Space";
      accessStatus?: InviteStatusType | null;
      description?: string | null;
      _id: string;
      name: string;
      slug: string;
      spaceType: SpaceType;
      hubSettingInfo?: {
        __typename?: "HubSettingPopulated";
        settings: { __typename?: "HubSetting"; spaceAccess: SpaceAccessEnum };
      } | null;
    }>;
  };
};

export type CreateTenantMutationVariables = Exact<{
  input: CreateNewTenantInput;
}>;

export type CreateTenantMutation = {
  __typename?: "Mutation";
  createNewTenant: {
    __typename?: "Tenant";
    ownerInfo?: {
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      email: string;
      image?: string | null;
      role?: RoleType | null;
    } | null;
  };
};

export type CreateNewTenantUserMutationVariables = Exact<{
  input: CreateNewTenantUserInput;
}>;

export type CreateNewTenantUserMutation = {
  __typename?: "Mutation";
  createNewTenantUser: string;
};

export type TenantGlobalInfoQueryVariables = Exact<{
  tenantId: Scalars["String"]["input"];
}>;

export type TenantGlobalInfoQuery = {
  __typename?: "Query";
  getATenantByTenantIdGlobal: {
    __typename?: "TenantGlobal";
    _id: string;
    tenantId: string;
    tenantName?: string | null;
    description?: string | null;
  };
};

export type TenantMetaInfoQueryVariables = Exact<{
  tenantId: Scalars["String"]["input"];
}>;

export type TenantMetaInfoQuery = {
  __typename?: "Query";
  getATenantByTenantIdGlobal: {
    __typename?: "TenantGlobal";
    tenantName?: string | null;
    description?: string | null;
    logo?: string | null;
  };
};

export type GetATenantByTenantIdQueryVariables = Exact<{
  tenantId: Scalars["String"]["input"];
}>;

export type GetATenantByTenantIdQuery = {
  __typename?: "Query";
  getATenantByTenantId: {
    __typename?: "Tenant";
    tenantName?: string | null;
    tenantId: string;
    description?: string | null;
    logo?: string | null;
    primaryColor?: string | null;
    secondaryColor?: string | null;
    replyToEmail?: string | null;
    banner?: string | null;
    hubCover?: string | null;
  };
};

export type TenantSummaryQueryVariables = Exact<{
  tenantId: Scalars["String"]["input"];
}>;

export type TenantSummaryQuery = {
  __typename?: "Query";
  getATenantByTenantId: { __typename?: "Tenant"; tenantName?: string | null };
};

export type EditATenantMutationVariables = Exact<{
  input: EditTenant;
}>;

export type EditATenantMutation = {
  __typename?: "Mutation";
  editATenant: { __typename?: "Tenant"; _id: string };
};

export type ListUserTenantInfoQueryVariables = Exact<{
  email: Scalars["String"]["input"];
}>;

export type ListUserTenantInfoQuery = {
  __typename?: "Query";
  listUserTenantInfo: Array<{
    __typename?: "UserTenant";
    _id: string;
    banner?: string | null;
    description?: string | null;
    lastVisit?: any | null;
    logo?: string | null;
    tenantId: string;
    tenantName?: string | null;
    tenantPackage?: string | null;
    totalMembers?: number | null;
    userRole?: RoleType | null;
  }>;
};

export type FilterUserQueryVariables = Exact<{
  input: UserFilterInput;
}>;

export type FilterUserQuery = {
  __typename?: "Query";
  filterUser: {
    __typename?: "UserProfileWithPagination";
    total: number;
    dynamicFilterServer?: string | null;
    dynamicFilterClient?: string | null;
    users: Array<{
      __typename?: "UserProfile";
      _id: string;
      createdAt?: any | null;
      displayName: string;
      email?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
      location?: string | null;
      phoneNumber?: string | null;
      role?: RoleType | null;
    }>;
  };
};

export type AcceptTenantInviteMutationVariables = Exact<{
  token: Scalars["String"]["input"];
}>;

export type AcceptTenantInviteMutation = {
  __typename?: "Mutation";
  acceptTenantInvite: string;
};

export type AcceptSpaceInviteMutationVariables = Exact<{
  token: Scalars["String"]["input"];
}>;

export type AcceptSpaceInviteMutation = {
  __typename?: "Mutation";
  acceptSpaceInvite: string;
};

export type GetUsersForSpaceInviteListQueryVariables = Exact<{
  input: UsersForSpaceInviteListInput;
}>;

export type GetUsersForSpaceInviteListQuery = {
  __typename?: "Query";
  getUsersForSpaceInviteList: Array<{
    __typename?: "UserProfileAndEmail";
    _id: string;
    displayName: string;
    email: string;
    firstName?: string | null;
    image?: string | null;
    lastName?: string | null;
    role?: RoleType | null;
  }>;
};

export type TenantEditThemeQueryVariables = Exact<{
  tenantId: Scalars["String"]["input"];
}>;

export type TenantEditThemeQuery = {
  __typename?: "Query";
  getATenantByTenantIdGlobal: { __typename?: "TenantGlobal"; _id: string };
};

export type SpaceMessageQueryVariables = Exact<{
  space: Scalars["String"]["input"];
  user?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  receiver?: InputMaybe<Scalars["String"]["input"]>;
  mediaId?: InputMaybe<Scalars["String"]["input"]>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  blogId?: InputMaybe<Scalars["String"]["input"]>;
  meetId?: InputMaybe<Scalars["String"]["input"]>;
  getPastMeetUp?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetFilter?: InputMaybe<MeetFilterInput>;
}>;

export type SpaceMessageQuery = {
  __typename?: "Query";
  listMessagesForSpace: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    prevToken?: string | null;
    isFirstPage?: boolean | null;
    blogInfo?: {
      __typename?: "SpaceBlog";
      _id: string;
      averageRatings?: number | null;
      myRating?: number | null;
      ratingsCount?: number | null;
      totalRatings?: number | null;
      type?: string | null;
      title: string;
      description?: string | null;
    } | null;
    mediaInfo?: {
      __typename?: "MediaDataType";
      _id: string;
      averageRatings?: number | null;
      myRating?: number | null;
      ratingsCount?: number | null;
      totalRatings?: number | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      name: string;
      description?: string | null;
      image: string;
      thumbnail?: string | null;
      customThumbnail?: string | null;
      linkType?: LinkTypeEnum | null;
    } | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      isPrivate?: boolean | null;
      receiverId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      replies?: Array<{
        __typename?: "Message";
        _id?: string | null;
        space?: string | null;
        content?: string | null;
        createdAt?: any | null;
        mediaId?: string | null;
        blogId?: string | null;
        senderId?: string | null;
        chatId?: string | null;
        isPrivate?: boolean | null;
        receiverId?: string | null;
        parentId?: string | null;
        isPinned?: boolean | null;
        totalReplies?: number | null;
        tenantId?: string | null;
        privateMessageReceivers?: Array<{
          __typename?: "UserProfile";
          _id: string;
        }> | null;
        senderInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
        receiverInfo?: {
          __typename?: "UserProfile";
          _id: string;
          displayName: string;
          lastName?: string | null;
          firstName?: string | null;
        } | null;
        files?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        links?: Array<{
          __typename?: "MediaDataType";
          _id: string;
          name: string;
          url: string;
          image: string;
          downloadUrl?: string | null;
          loading?: boolean | null;
          type?: string | null;
          mediaType: MediaTypeEnum;
          linkMetaData?: {
            __typename?: "LinkMetaData";
            canEmbed?: boolean | null;
            platform?: {
              __typename?: "Platform";
              name?: string | null;
              favicon?: string | null;
            } | null;
          } | null;
        }> | null;
        spaceInfo?: {
          __typename?: "BasicSpace";
          slug: string;
          name: string;
          spaceType: string;
        } | null;
        roomInfo?: {
          __typename?: "BasicRoom";
          name: string;
          slug: string;
        } | null;
        meetInfo?: {
          __typename?: "BasicMeetup";
          meetId?: string | null;
          startedTime?: any | null;
          description?: string | null;
          name?: string | null;
          meetupType?: MeetupTypeEnum | null;
          meetStatus?: MeetStatusEnum | null;
          meetNowEndTime?: any | null;
          slug?: string | null;
          createdAt?: any | null;
          _id?: string | null;
          participants?: Array<{
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            image?: string | null;
            lastName?: string | null;
          }> | null;
        } | null;
        replySiblingParentId?: {
          __typename?: "Message";
          senderInfo?: {
            __typename?: "UserProfile";
            displayName: string;
            firstName?: string | null;
            lastName?: string | null;
            isInMeet?: boolean | null;
          } | null;
        } | null;
        emojis?: Array<{
          __typename?: "Emoji";
          name: string;
          emoji: string;
          emojiCode: string;
          image: string;
          skinTone: string;
          userList?: Array<{
            __typename?: "EmojiUserList";
            userId: {
              __typename?: "Member";
              _id: string;
              displayName?: string | null;
              firstName?: string | null;
              lastName?: string | null;
            };
          }> | null;
        }> | null;
        blogInfo?: {
          __typename?: "BasicSpaceBlog";
          _id: string;
          title: string;
        } | null;
        archiveInfo?: {
          __typename?: "BasicSpaceArchive";
          _id: string;
          archiveName: string;
        } | null;
        mediaInfo?: {
          __typename?: "BasicMediaDataType";
          _id: string;
          name: string;
        } | null;
        chatInfo?: {
          __typename?: "ChatInfo";
          _id: string;
          chatUserName?: string | null;
        } | null;
        inheritance?: {
          __typename?: "MessageInheritance";
          source: string;
          link: string;
          breadcrumb: string;
        } | null;
      }> | null;
      privateMessageReceivers?: Array<{
        __typename?: "UserProfile";
        _id: string;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
      receiverInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      blogInfo?: {
        __typename?: "BasicSpaceBlog";
        _id: string;
        title: string;
      } | null;
      archiveInfo?: {
        __typename?: "BasicSpaceArchive";
        _id: string;
        archiveName: string;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        _id: string;
        chatUserName?: string | null;
      } | null;
      inheritance?: {
        __typename?: "MessageInheritance";
        source: string;
        link: string;
        breadcrumb: string;
      } | null;
    }>;
  };
};

export type OnSpaceMessageSubscriptionVariables = Exact<{
  space?: InputMaybe<Scalars["String"]["input"]>;
  tenantId: Scalars["String"]["input"];
}>;

export type OnSpaceMessageSubscription = {
  __typename?: "Subscription";
  onCreateMessageBySpaceId: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    isPrivate?: boolean | null;
    receiverId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      isPrivate?: boolean | null;
      receiverId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      privateMessageReceivers?: Array<{
        __typename?: "UserProfile";
        _id: string;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
      receiverInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      blogInfo?: {
        __typename?: "BasicSpaceBlog";
        _id: string;
        title: string;
      } | null;
      archiveInfo?: {
        __typename?: "BasicSpaceArchive";
        _id: string;
        archiveName: string;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        _id: string;
        chatUserName?: string | null;
      } | null;
      inheritance?: {
        __typename?: "MessageInheritance";
        source: string;
        link: string;
        breadcrumb: string;
      } | null;
    }> | null;
    privateMessageReceivers?: Array<{
      __typename?: "UserProfile";
      _id: string;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
      isInMeet?: boolean | null;
    } | null;
    receiverInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    blogInfo?: {
      __typename?: "BasicSpaceBlog";
      _id: string;
      title: string;
    } | null;
    archiveInfo?: {
      __typename?: "BasicSpaceArchive";
      _id: string;
      archiveName: string;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      _id: string;
      chatUserName?: string | null;
    } | null;
    inheritance?: {
      __typename?: "MessageInheritance";
      source: string;
      link: string;
      breadcrumb: string;
    } | null;
  };
};

export type OnHubMessageSubscriptionVariables = Exact<{
  receiverId: Scalars["String"]["input"];
  tenantId: Scalars["String"]["input"];
}>;

export type OnHubMessageSubscription = {
  __typename?: "Subscription";
  onCreateHomeMessage?: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    isPrivate?: boolean | null;
    receiverId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      isPrivate?: boolean | null;
      receiverId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      privateMessageReceivers?: Array<{
        __typename?: "UserProfile";
        _id: string;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
      receiverInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      blogInfo?: {
        __typename?: "BasicSpaceBlog";
        _id: string;
        title: string;
      } | null;
      archiveInfo?: {
        __typename?: "BasicSpaceArchive";
        _id: string;
        archiveName: string;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        _id: string;
        chatUserName?: string | null;
      } | null;
      inheritance?: {
        __typename?: "MessageInheritance";
        source: string;
        link: string;
        breadcrumb: string;
      } | null;
    }> | null;
    privateMessageReceivers?: Array<{
      __typename?: "UserProfile";
      _id: string;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
      isInMeet?: boolean | null;
    } | null;
    receiverInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    blogInfo?: {
      __typename?: "BasicSpaceBlog";
      _id: string;
      title: string;
    } | null;
    archiveInfo?: {
      __typename?: "BasicSpaceArchive";
      _id: string;
      archiveName: string;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      _id: string;
      chatUserName?: string | null;
    } | null;
    inheritance?: {
      __typename?: "MessageInheritance";
      source: string;
      link: string;
      breadcrumb: string;
    } | null;
  } | null;
};

export type CreatePostMutationVariables = Exact<{
  input?: InputMaybe<MessageInput>;
}>;

export type CreatePostMutation = {
  __typename?: "Mutation";
  createMessage?: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    isPrivate?: boolean | null;
    receiverId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      isPrivate?: boolean | null;
      receiverId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      privateMessageReceivers?: Array<{
        __typename?: "UserProfile";
        _id: string;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
      receiverInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      blogInfo?: {
        __typename?: "BasicSpaceBlog";
        _id: string;
        title: string;
      } | null;
      archiveInfo?: {
        __typename?: "BasicSpaceArchive";
        _id: string;
        archiveName: string;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        _id: string;
        chatUserName?: string | null;
      } | null;
      inheritance?: {
        __typename?: "MessageInheritance";
        source: string;
        link: string;
        breadcrumb: string;
      } | null;
    }> | null;
    privateMessageReceivers?: Array<{
      __typename?: "UserProfile";
      _id: string;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
      isInMeet?: boolean | null;
    } | null;
    receiverInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    blogInfo?: {
      __typename?: "BasicSpaceBlog";
      _id: string;
      title: string;
    } | null;
    archiveInfo?: {
      __typename?: "BasicSpaceArchive";
      _id: string;
      archiveName: string;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      _id: string;
      chatUserName?: string | null;
    } | null;
    inheritance?: {
      __typename?: "MessageInheritance";
      source: string;
      link: string;
      breadcrumb: string;
    } | null;
  } | null;
};

export type EditPostMutationVariables = Exact<{
  input: EditMessageInput;
}>;

export type EditPostMutation = {
  __typename?: "Mutation";
  editAMessage: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    isPrivate?: boolean | null;
    receiverId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: any | null;
      mediaId?: string | null;
      blogId?: string | null;
      senderId?: string | null;
      chatId?: string | null;
      isPrivate?: boolean | null;
      receiverId?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      tenantId?: string | null;
      privateMessageReceivers?: Array<{
        __typename?: "UserProfile";
        _id: string;
      }> | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
      receiverInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName: string;
        lastName?: string | null;
        firstName?: string | null;
      } | null;
      files?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      links?: Array<{
        __typename?: "MediaDataType";
        _id: string;
        name: string;
        url: string;
        image: string;
        downloadUrl?: string | null;
        loading?: boolean | null;
        type?: string | null;
        mediaType: MediaTypeEnum;
        linkMetaData?: {
          __typename?: "LinkMetaData";
          canEmbed?: boolean | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
      }> | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      roomInfo?: {
        __typename?: "BasicRoom";
        name: string;
        slug: string;
      } | null;
      meetInfo?: {
        __typename?: "BasicMeetup";
        meetId?: string | null;
        startedTime?: any | null;
        description?: string | null;
        name?: string | null;
        meetupType?: MeetupTypeEnum | null;
        meetStatus?: MeetStatusEnum | null;
        meetNowEndTime?: any | null;
        slug?: string | null;
        createdAt?: any | null;
        _id?: string | null;
        participants?: Array<{
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          image?: string | null;
          lastName?: string | null;
        }> | null;
      } | null;
      replySiblingParentId?: {
        __typename?: "Message";
        senderInfo?: {
          __typename?: "UserProfile";
          displayName: string;
          firstName?: string | null;
          lastName?: string | null;
          isInMeet?: boolean | null;
        } | null;
      } | null;
      emojis?: Array<{
        __typename?: "Emoji";
        name: string;
        emoji: string;
        emojiCode: string;
        image: string;
        skinTone: string;
        userList?: Array<{
          __typename?: "EmojiUserList";
          userId: {
            __typename?: "Member";
            _id: string;
            displayName?: string | null;
            firstName?: string | null;
            lastName?: string | null;
          };
        }> | null;
      }> | null;
      blogInfo?: {
        __typename?: "BasicSpaceBlog";
        _id: string;
        title: string;
      } | null;
      archiveInfo?: {
        __typename?: "BasicSpaceArchive";
        _id: string;
        archiveName: string;
      } | null;
      mediaInfo?: {
        __typename?: "BasicMediaDataType";
        _id: string;
        name: string;
      } | null;
      chatInfo?: {
        __typename?: "ChatInfo";
        _id: string;
        chatUserName?: string | null;
      } | null;
      inheritance?: {
        __typename?: "MessageInheritance";
        source: string;
        link: string;
        breadcrumb: string;
      } | null;
    }> | null;
    privateMessageReceivers?: Array<{
      __typename?: "UserProfile";
      _id: string;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
      isInMeet?: boolean | null;
    } | null;
    receiverInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    blogInfo?: {
      __typename?: "BasicSpaceBlog";
      _id: string;
      title: string;
    } | null;
    archiveInfo?: {
      __typename?: "BasicSpaceArchive";
      _id: string;
      archiveName: string;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      _id: string;
      chatUserName?: string | null;
    } | null;
    inheritance?: {
      __typename?: "MessageInheritance";
      source: string;
      link: string;
      breadcrumb: string;
    } | null;
  };
};

export type DeleteAMessageMutationVariables = Exact<{
  messageId: Scalars["String"]["input"];
}>;

export type DeleteAMessageMutation = {
  __typename?: "Mutation";
  deleteAMessage: string;
};

export type ToggleReactionMutationVariables = Exact<{
  input: AddEmojiInput;
}>;

export type ToggleReactionMutation = {
  __typename?: "Mutation";
  toggleReaction: string;
};

export type SearchMessageQueryVariables = Exact<{
  space: Scalars["String"]["input"];
  user?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  receiver?: InputMaybe<Scalars["String"]["input"]>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  fileType?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
  mediaType?: InputMaybe<MediaTypeEnum>;
}>;

export type SearchMessageQuery = {
  __typename?: "Query";
  listMessagesForSpace: {
    __typename?: "MessageConnection";
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: any | null;
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        firstName?: string | null;
        lastName?: string | null;
        displayName: string;
        image?: string | null;
      } | null;
    }>;
  };
};

export type MessageFragmentFragment = {
  __typename?: "Message";
  _id?: string | null;
  space?: string | null;
  content?: string | null;
  createdAt?: any | null;
  mediaId?: string | null;
  blogId?: string | null;
  senderId?: string | null;
  chatId?: string | null;
  isPrivate?: boolean | null;
  receiverId?: string | null;
  parentId?: string | null;
  isPinned?: boolean | null;
  totalReplies?: number | null;
  tenantId?: string | null;
  privateMessageReceivers?: Array<{
    __typename?: "UserProfile";
    _id: string;
  }> | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    firstName?: string | null;
    lastName?: string | null;
    isInMeet?: boolean | null;
  } | null;
  receiverInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    lastName?: string | null;
    firstName?: string | null;
  } | null;
  files?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  links?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  spaceInfo?: {
    __typename?: "BasicSpace";
    slug: string;
    name: string;
    spaceType: string;
  } | null;
  roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
  meetInfo?: {
    __typename?: "BasicMeetup";
    meetId?: string | null;
    startedTime?: any | null;
    description?: string | null;
    name?: string | null;
    meetupType?: MeetupTypeEnum | null;
    meetStatus?: MeetStatusEnum | null;
    meetNowEndTime?: any | null;
    slug?: string | null;
    createdAt?: any | null;
    _id?: string | null;
    participants?: Array<{
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    }> | null;
  } | null;
  replySiblingParentId?: {
    __typename?: "Message";
    senderInfo?: {
      __typename?: "UserProfile";
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
      isInMeet?: boolean | null;
    } | null;
  } | null;
  emojis?: Array<{
    __typename?: "Emoji";
    name: string;
    emoji: string;
    emojiCode: string;
    image: string;
    skinTone: string;
    userList?: Array<{
      __typename?: "EmojiUserList";
      userId: {
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
      };
    }> | null;
  }> | null;
  blogInfo?: {
    __typename?: "BasicSpaceBlog";
    _id: string;
    title: string;
  } | null;
  archiveInfo?: {
    __typename?: "BasicSpaceArchive";
    _id: string;
    archiveName: string;
  } | null;
  mediaInfo?: {
    __typename?: "BasicMediaDataType";
    _id: string;
    name: string;
  } | null;
  chatInfo?: {
    __typename?: "ChatInfo";
    _id: string;
    chatUserName?: string | null;
  } | null;
  inheritance?: {
    __typename?: "MessageInheritance";
    source: string;
    link: string;
    breadcrumb: string;
  } | null;
};

export type MessageFragment = {
  __typename?: "Message";
  _id?: string | null;
  space?: string | null;
  content?: string | null;
  createdAt?: any | null;
  mediaId?: string | null;
  blogId?: string | null;
  senderId?: string | null;
  chatId?: string | null;
  isPrivate?: boolean | null;
  receiverId?: string | null;
  parentId?: string | null;
  isPinned?: boolean | null;
  totalReplies?: number | null;
  tenantId?: string | null;
  replies?: Array<{
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: any | null;
    mediaId?: string | null;
    blogId?: string | null;
    senderId?: string | null;
    chatId?: string | null;
    isPrivate?: boolean | null;
    receiverId?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    tenantId?: string | null;
    privateMessageReceivers?: Array<{
      __typename?: "UserProfile";
      _id: string;
    }> | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
      isInMeet?: boolean | null;
    } | null;
    receiverInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName: string;
      lastName?: string | null;
      firstName?: string | null;
    } | null;
    files?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    links?: Array<{
      __typename?: "MediaDataType";
      _id: string;
      name: string;
      url: string;
      image: string;
      downloadUrl?: string | null;
      loading?: boolean | null;
      type?: string | null;
      mediaType: MediaTypeEnum;
      linkMetaData?: {
        __typename?: "LinkMetaData";
        canEmbed?: boolean | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
    }> | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
    meetInfo?: {
      __typename?: "BasicMeetup";
      meetId?: string | null;
      startedTime?: any | null;
      description?: string | null;
      name?: string | null;
      meetupType?: MeetupTypeEnum | null;
      meetStatus?: MeetStatusEnum | null;
      meetNowEndTime?: any | null;
      slug?: string | null;
      createdAt?: any | null;
      _id?: string | null;
      participants?: Array<{
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      }> | null;
    } | null;
    replySiblingParentId?: {
      __typename?: "Message";
      senderInfo?: {
        __typename?: "UserProfile";
        displayName: string;
        firstName?: string | null;
        lastName?: string | null;
        isInMeet?: boolean | null;
      } | null;
    } | null;
    emojis?: Array<{
      __typename?: "Emoji";
      name: string;
      emoji: string;
      emojiCode: string;
      image: string;
      skinTone: string;
      userList?: Array<{
        __typename?: "EmojiUserList";
        userId: {
          __typename?: "Member";
          _id: string;
          displayName?: string | null;
          firstName?: string | null;
          lastName?: string | null;
        };
      }> | null;
    }> | null;
    blogInfo?: {
      __typename?: "BasicSpaceBlog";
      _id: string;
      title: string;
    } | null;
    archiveInfo?: {
      __typename?: "BasicSpaceArchive";
      _id: string;
      archiveName: string;
    } | null;
    mediaInfo?: {
      __typename?: "BasicMediaDataType";
      _id: string;
      name: string;
    } | null;
    chatInfo?: {
      __typename?: "ChatInfo";
      _id: string;
      chatUserName?: string | null;
    } | null;
    inheritance?: {
      __typename?: "MessageInheritance";
      source: string;
      link: string;
      breadcrumb: string;
    } | null;
  }> | null;
  privateMessageReceivers?: Array<{
    __typename?: "UserProfile";
    _id: string;
  }> | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    firstName?: string | null;
    lastName?: string | null;
    isInMeet?: boolean | null;
  } | null;
  receiverInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName: string;
    lastName?: string | null;
    firstName?: string | null;
  } | null;
  files?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  links?: Array<{
    __typename?: "MediaDataType";
    _id: string;
    name: string;
    url: string;
    image: string;
    downloadUrl?: string | null;
    loading?: boolean | null;
    type?: string | null;
    mediaType: MediaTypeEnum;
    linkMetaData?: {
      __typename?: "LinkMetaData";
      canEmbed?: boolean | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
  }> | null;
  spaceInfo?: {
    __typename?: "BasicSpace";
    slug: string;
    name: string;
    spaceType: string;
  } | null;
  roomInfo?: { __typename?: "BasicRoom"; name: string; slug: string } | null;
  meetInfo?: {
    __typename?: "BasicMeetup";
    meetId?: string | null;
    startedTime?: any | null;
    description?: string | null;
    name?: string | null;
    meetupType?: MeetupTypeEnum | null;
    meetStatus?: MeetStatusEnum | null;
    meetNowEndTime?: any | null;
    slug?: string | null;
    createdAt?: any | null;
    _id?: string | null;
    participants?: Array<{
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    }> | null;
  } | null;
  replySiblingParentId?: {
    __typename?: "Message";
    senderInfo?: {
      __typename?: "UserProfile";
      displayName: string;
      firstName?: string | null;
      lastName?: string | null;
      isInMeet?: boolean | null;
    } | null;
  } | null;
  emojis?: Array<{
    __typename?: "Emoji";
    name: string;
    emoji: string;
    emojiCode: string;
    image: string;
    skinTone: string;
    userList?: Array<{
      __typename?: "EmojiUserList";
      userId: {
        __typename?: "Member";
        _id: string;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
      };
    }> | null;
  }> | null;
  blogInfo?: {
    __typename?: "BasicSpaceBlog";
    _id: string;
    title: string;
  } | null;
  archiveInfo?: {
    __typename?: "BasicSpaceArchive";
    _id: string;
    archiveName: string;
  } | null;
  mediaInfo?: {
    __typename?: "BasicMediaDataType";
    _id: string;
    name: string;
  } | null;
  chatInfo?: {
    __typename?: "ChatInfo";
    _id: string;
    chatUserName?: string | null;
  } | null;
  inheritance?: {
    __typename?: "MessageInheritance";
    source: string;
    link: string;
    breadcrumb: string;
  } | null;
};

export type EmojiFragmentFragment = {
  __typename?: "Emoji";
  name: string;
  emoji: string;
  emojiCode: string;
  image: string;
  skinTone: string;
  userList?: Array<{
    __typename?: "EmojiUserList";
    userId: {
      __typename?: "Member";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      lastName?: string | null;
    };
  }> | null;
};

export type MeetupFragmentFragment = {
  __typename?: "BasicMeetup";
  meetId?: string | null;
  startedTime?: any | null;
  description?: string | null;
  name?: string | null;
  meetupType?: MeetupTypeEnum | null;
  meetStatus?: MeetStatusEnum | null;
  meetNowEndTime?: any | null;
  slug?: string | null;
  createdAt?: any | null;
  _id?: string | null;
  participants?: Array<{
    __typename?: "Member";
    _id: string;
    displayName?: string | null;
    firstName?: string | null;
    image?: string | null;
    lastName?: string | null;
  }> | null;
};

export type UserQueryVariables = Exact<{
  userId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type UserQuery = {
  __typename?: "Query";
  getUserInfo: {
    __typename?: "Member";
    _id: string;
    displayName?: string | null;
    email: string;
    firstName?: string | null;
    image?: string | null;
    lastName?: string | null;
    role?: RoleType | null;
    location?: string | null;
    description?: string | null;
    timeZone?: string | null;
    postCount?: number | null;
    phoneNumber?: string | null;
    title?: string | null;
  };
};

export type IdentifyUserQueryVariables = Exact<{
  input: CheckUserExistenceInput;
}>;

export type IdentifyUserQuery = {
  __typename?: "Query";
  checkUserExistence: StatusType;
};

export type UpdateUserMutationVariables = Exact<{
  input: EditUser;
}>;

export type UpdateUserMutation = {
  __typename?: "Mutation";
  updateUser: string;
};

export type CreateInviteMutationVariables = Exact<{
  input: Array<NewInviteInput> | NewInviteInput;
}>;

export type CreateInviteMutation = {
  __typename?: "Mutation";
  createNewInvite: string;
};

export type CreateTenantUserMutationVariables = Exact<{
  input: CreateUserInput;
}>;

export type CreateTenantUserMutation = {
  __typename?: "Mutation";
  createNewUser: string;
};

export type SpaceRoleQueryVariables = Exact<{
  spaceId: Scalars["String"]["input"];
}>;

export type SpaceRoleQuery = {
  __typename?: "Query";
  getMySpaceRole: SpaceRoleType;
};

export type RemoveUsersMutationVariables = Exact<{
  input: RemoveUsersInput;
}>;

export type RemoveUsersMutation = {
  __typename?: "Mutation";
  removeUsers: string;
};

export type UserNameQueryVariables = Exact<{
  userId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type UserNameQuery = {
  __typename?: "Query";
  getUserInfo: {
    __typename?: "Member";
    firstName?: string | null;
    lastName?: string | null;
  };
};

export const ApplicationFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Application" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Application" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "logo" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApplicationFragment, unknown>;
export const ApplicationSettingFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ApplicationSetting" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ApplicationSetting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "appId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Application" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "isTurnedOn" } },
          { kind: "Field", name: { kind: "Name", value: "installedAt" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Application" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Application" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "logo" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ApplicationSettingFragment, unknown>;
export const BlogFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Blog" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceBlog" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          { kind: "Field", name: { kind: "Name", value: "coverImage" } },
          { kind: "Field", name: { kind: "Name", value: "images" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogFragment, unknown>;
export const UserBasicFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "UserBasic" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "UserProfile" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "displayName" } },
          { kind: "Field", name: { kind: "Name", value: "firstName" } },
          { kind: "Field", name: { kind: "Name", value: "email" } },
          { kind: "Field", name: { kind: "Name", value: "lastName" } },
          { kind: "Field", name: { kind: "Name", value: "role" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UserBasicFragment, unknown>;
export const ChatFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatFragment, unknown>;
export const ConversationFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Conversation" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatData" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ConversationFragment, unknown>;
export const ContentFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ContentFragment, unknown>;
export const MeetupFragmentFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MeetupFragmentFragment, unknown>;
export const EmojiFragmentFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EmojiFragmentFragment, unknown>;
export const DirectMessageFragmentFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "inviteType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adminSenderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DirectMessageFragmentFragment, unknown>;
export const DirectMessageFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "DirectMessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DirectMessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "inviteType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adminSenderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DirectMessageFragment, unknown>;
export const MessageFragmentMeetupFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragmentMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "meetupType" } },
                { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetNowEndTime" },
                },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MessageFragmentMeetupFragment, unknown>;
export const MessageMeetupFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragmentMeetup" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragmentMeetup" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragmentMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "meetupType" } },
                { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetNowEndTime" },
                },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MessageMeetupFragment, unknown>;
export const MentionFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Mention" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MentionedMessages" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MentionFragment, unknown>;
export const NotificationFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Notification" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Notification" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "tenant" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "meetups" } },
          { kind: "Field", name: { kind: "Name", value: "rooms" } },
          { kind: "Field", name: { kind: "Name", value: "participants" } },
          { kind: "Field", name: { kind: "Name", value: "saved" } },
          { kind: "Field", name: { kind: "Name", value: "mentions" } },
          { kind: "Field", name: { kind: "Name", value: "messages" } },
          { kind: "Field", name: { kind: "Name", value: "apps" } },
          { kind: "Field", name: { kind: "Name", value: "contents" } },
          { kind: "Field", name: { kind: "Name", value: "blogs" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<NotificationFragment, unknown>;
export const RoomFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Room" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "participantCount" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RoomFragment, unknown>;
export const ShelfDetailFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ShelfDetail" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SimpleSpaceArchive" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "archiveName" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "files" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ShelfDetailFragment, unknown>;
export const ShelfFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Shelf" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ShelfVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          { kind: "Field", name: { kind: "Name", value: "hasAccess" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "settings" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "archiveAccess" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ShelfDetail" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ShelfDetail" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SimpleSpaceArchive" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "archiveName" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "files" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ShelfFragment, unknown>;
export const MediaContentFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaContent" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          { kind: "Field", name: { kind: "Name", value: "hash" } },
          { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "customThumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "linkType" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "tags" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "videoMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "platform" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "favicon" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pricing" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "cost" } },
                { kind: "Field", name: { kind: "Name", value: "currency" } },
                { kind: "Field", name: { kind: "Name", value: "discount" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MediaContentFragment, unknown>;
export const MediaWithVersionFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaWithVersion" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "access" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaContent" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaContent" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          { kind: "Field", name: { kind: "Name", value: "hash" } },
          { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "customThumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "linkType" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "tags" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "videoMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "platform" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "favicon" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pricing" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "cost" } },
                { kind: "Field", name: { kind: "Name", value: "currency" } },
                { kind: "Field", name: { kind: "Name", value: "discount" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MediaWithVersionFragment, unknown>;
export const SpaceFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Space" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "banner" },
            name: { kind: "Name", value: "discoveryImage" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpaceFragment, unknown>;
export const SpaceDiscoveryFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpaceDiscovery" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "members" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpaceDiscoveryFragment, unknown>;
export const SpaceListFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpaceList" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpaceListFragment, unknown>;
export const MessageFragmentFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MessageFragmentFragment, unknown>;
export const MessageFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MessageFragment, unknown>;
export const BreadcrumbDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Breadcrumb" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "meetup" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "bRoom" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getBreadCrumb" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "space" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "space" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "room" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "room" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "meetUp" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "meetup" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "bRoom" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "bRoom" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "chatId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "chatId" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "space" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceType" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "room" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetup" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "bRoom" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BreadcrumbQuery, BreadcrumbQueryVariables>;
export const InstalledAppsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "InstalledApps" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ApplicationSettingInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllInstalledApps" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ApplicationSetting" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Application" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Application" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "logo" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ApplicationSetting" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ApplicationSetting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "appId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Application" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "isTurnedOn" } },
          { kind: "Field", name: { kind: "Name", value: "installedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<InstalledAppsQuery, InstalledAppsQueryVariables>;
export const RecommendedAppsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "RecommendedApps" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ApplicationSettingInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllRecommendedApps" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ApplicationSetting" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Application" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Application" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "logo" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ApplicationSetting" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ApplicationSetting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "appId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Application" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "isTurnedOn" } },
          { kind: "Field", name: { kind: "Name", value: "installedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RecommendedAppsQuery,
  RecommendedAppsQueryVariables
>;
export const AppDetailsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AppDetails" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "slug" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getApplicationBySlugForAdmin" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "slug" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "slug" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Application" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Application" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Application" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "logo" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AppDetailsQuery, AppDetailsQueryVariables>;
export const AppSettingIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AppSettingId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetApplicationSettingIdInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getApplicationSettingId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AppSettingIdQuery, AppSettingIdQueryVariables>;
export const UpdateAnApplicationSettingForUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateAnApplicationSettingForUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditApplicationSetting" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateAnApplicationSettingForUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ApplicationSetting" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Application" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Application" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "logo" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ApplicationSetting" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ApplicationSetting" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "appId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Application" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "isTurnedOn" } },
          { kind: "Field", name: { kind: "Name", value: "installedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateAnApplicationSettingForUserMutation,
  UpdateAnApplicationSettingForUserMutationVariables
>;
export const DeleteAnApplicationForUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteAnApplicationForUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "appSettingId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteAnApplicationForUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "appSettingId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "appSettingId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteAnApplicationForUserMutation,
  DeleteAnApplicationForUserMutationVariables
>;
export const CreateBlogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateBlog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "archive" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "title" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "body" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "description" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewSpaceBlog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "spaceSlug" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "space" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "title" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "title" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "body" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "body" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "description" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "description" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "archiveId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "archive" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Blog" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Blog" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceBlog" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          { kind: "Field", name: { kind: "Name", value: "coverImage" } },
          { kind: "Field", name: { kind: "Name", value: "images" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateBlogMutation, CreateBlogMutationVariables>;
export const EditBlogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditBlog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditSpaceBlog" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editASpaceBlog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Blog" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Blog" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceBlog" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          { kind: "Field", name: { kind: "Name", value: "coverImage" } },
          { kind: "Field", name: { kind: "Name", value: "images" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EditBlogMutation, EditBlogMutationVariables>;
export const DeleteBlogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteBlog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetASpaceBlogById" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteSpaceBlog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DeleteBlogMutation, DeleteBlogMutationVariables>;
export const BlogsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Blogs" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetAllSpaceBlogInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllSpaceBlogs" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "blogs" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Blog" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Blog" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceBlog" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          { kind: "Field", name: { kind: "Name", value: "coverImage" } },
          { kind: "Field", name: { kind: "Name", value: "images" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogsQuery, BlogsQueryVariables>;
export const GetASpaceBlogByIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetASpaceBlogById" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetASpaceBlogById" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getASpaceBlogById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Blog" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Blog" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceBlog" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "title" } },
          { kind: "Field", name: { kind: "Name", value: "body" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "updatedAt" } },
          { kind: "Field", name: { kind: "Name", value: "coverImage" } },
          { kind: "Field", name: { kind: "Name", value: "images" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetASpaceBlogByIdQuery,
  GetASpaceBlogByIdQueryVariables
>;
export const BlogMetaDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "BlogMeta" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetASpaceBlogById" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getASpaceBlogById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<BlogMetaQuery, BlogMetaQueryVariables>;
export const GetAllGroupsForATenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllGroupsForATenant" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllGroupsForATenant" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "itemCount" } },
                { kind: "Field", name: { kind: "Name", value: "items" } },
                { kind: "Field", name: { kind: "Name", value: "liveFilters" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilter" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterClient" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterServer" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAllGroupsForATenantQuery,
  GetAllGroupsForATenantQueryVariables
>;
export const GetAllGroupsForASpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllGroupsForASpace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetAllGroupsForASpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllGroupsForASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "items" } },
                { kind: "Field", name: { kind: "Name", value: "itemCount" } },
                { kind: "Field", name: { kind: "Name", value: "liveFilters" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilter" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterClient" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterServer" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAllGroupsForASpaceQuery,
  GetAllGroupsForASpaceQueryVariables
>;
export const CreateNewGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateNewGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GroupInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "itemCount" } },
                { kind: "Field", name: { kind: "Name", value: "items" } },
                { kind: "Field", name: { kind: "Name", value: "liveFilters" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilter" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterClient" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterServer" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateNewGroupMutation,
  CreateNewGroupMutationVariables
>;
export const AddOrRemoveItemsOnGroupsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AddOrRemoveItemsOnGroups" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "AddOrRemoveItemsOnAGroupInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addOrRemoveItemsOnGroups" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "itemCount" } },
                { kind: "Field", name: { kind: "Name", value: "items" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AddOrRemoveItemsOnGroupsMutation,
  AddOrRemoveItemsOnGroupsMutationVariables
>;
export const UpdateAGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateAGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditGroup" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateAGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "items" } },
                { kind: "Field", name: { kind: "Name", value: "itemCount" } },
                { kind: "Field", name: { kind: "Name", value: "liveFilters" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilter" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterClient" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "dynamicFilterServer" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateAGroupMutation,
  UpdateAGroupMutationVariables
>;
export const DeleteAGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteAGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GroupItemsInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteAGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteAGroupMutation,
  DeleteAGroupMutationVariables
>;
export const ViewItemsInAUserGroupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ViewItemsInAUserGroup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ViewGroupItemsInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "viewItemsInAUserGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "users" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "location" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "phoneNumber" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilterServer" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilterClient" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ViewItemsInAUserGroupQuery,
  ViewItemsInAUserGroupQueryVariables
>;
export const GroupMembersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GroupMembers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ViewGroupItemsInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "viewItemsInAUserGroup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "users" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "location" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "phoneNumber" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GroupMembersQuery, GroupMembersQueryVariables>;
export const GetAdminIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAdminId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "AdminChatReferenceContext" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAdminChatReference" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetAdminIdQuery, GetAdminIdQueryVariables>;
export const JoinSpaceRequestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "JoinSpaceRequest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "RequestAccessInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "requestSpaceAccess" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  JoinSpaceRequestMutation,
  JoinSpaceRequestMutationVariables
>;
export const AcceptRequestAccessDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AcceptRequestAccess" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "inviteId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "acceptRequestAccess" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "inviteId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "inviteId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AcceptRequestAccessMutation,
  AcceptRequestAccessMutationVariables
>;
export const CancelRequestSpaceAccessDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CancelRequestSpaceAccess" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "inviteId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "cancelRequestSpaceAccess" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "inviteId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "inviteId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CancelRequestSpaceAccessMutation,
  CancelRequestSpaceAccessMutationVariables
>;
export const GetAllFavoriteEntitiesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllFavoriteEntities" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllFavoriteEntities" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "entities" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "entityType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "image" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "hash" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "memberCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "room" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "space" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAllFavoriteEntitiesQuery,
  GetAllFavoriteEntitiesQueryVariables
>;
export const ToggleFavouriteDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ToggleFavourite" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "AddToFavoriteListInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addOrRemoveAnEntityToFavoriteList" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "entities" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ToggleFavouriteMutation,
  ToggleFavouriteMutationVariables
>;
export const GetFavouriteStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetFavouriteStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SpaceHubSettingInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "checkIfItemAddedToFavoriteList" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetFavouriteStatusQuery,
  GetFavouriteStatusQueryVariables
>;
export const GetUserAndGroupDataDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetUserAndGroupData" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "MentionListFilter" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getUserAndGroupData" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "isGroup" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetUserAndGroupDataQuery,
  GetUserAndGroupDataQueryVariables
>;
export const ContentsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Contents" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Int" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FileBundleSortEnum" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaType" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MediaTypeEnum" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "searchTerm" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileType" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "meetId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listUserFileBundle" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "limit" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "space" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "space" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "room" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "room" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "chatId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "chatId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "meetId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "meetId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "filter" },
                      value: {
                        kind: "ObjectValue",
                        fields: [
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "mediaType" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "mediaType" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "searchTerm" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "searchTerm" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "fileType" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "fileType" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "userId" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "userId" },
                            },
                          },
                        ],
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "sortBy" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "sortBy" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "nextToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "nextToken" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "mediaData" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Content" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "location" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "size" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "customThumbnail" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "linkType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "blogId" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "spaceType" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "roomInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "senderInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "modifiedAt" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ContentsQuery, ContentsQueryVariables>;
export const OnThumbnailUploadConfirmedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnThumbnailUploadConfirmed" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "id" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onThumbnailUploadConfirmed" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "_id" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "id" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
                { kind: "Field", name: { kind: "Name", value: "loading" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "mediaType" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnThumbnailUploadConfirmedSubscription,
  OnThumbnailUploadConfirmedSubscriptionVariables
>;
export const GetContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAMediaData" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "mediaId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "mediaId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetContentQuery, GetContentQueryVariables>;
export const DirectConversationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DirectConversations" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ChatUsersQueryInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listChatData" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Conversation" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Conversation" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatData" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DirectConversationsQuery,
  DirectConversationsQueryVariables
>;
export const OnCreateDirectMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnCreateDirectMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "receiverId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateDirectMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "receiverId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "receiverId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Conversation" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Conversation" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatData" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnCreateDirectMessagesSubscription,
  OnCreateDirectMessagesSubscriptionVariables
>;
export const AdminMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "AdminMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "prevToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "order" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MessageOrderType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parentId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "filter" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "AdminMessageFilter" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listAdminMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "adminMessageFilter" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "filter" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "spaceMessageInput" },
                      value: {
                        kind: "ObjectValue",
                        fields: [
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "limit" },
                            value: { kind: "IntValue", value: "20" },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "order" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "order" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "space" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "space" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "room" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "room" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "nextToken" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "nextToken" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "prevToken" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "prevToken" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "chatId" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "chatId" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "parentId" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "parentId" },
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "isFirstPage" } },
                { kind: "Field", name: { kind: "Name", value: "chatId" } },
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
                { kind: "Field", name: { kind: "Name", value: "prevToken" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DirectMessage" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "inviteType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adminSenderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "DirectMessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DirectMessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<AdminMessageQuery, AdminMessageQueryVariables>;
export const DirectMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DirectMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "prevToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "order" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MessageOrderType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parentId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "blogId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "isAdminList" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listDirectMessagesForAUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: { kind: "IntValue", value: "20" },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "order" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "order" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "space" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "space" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "nextToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "nextToken" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "prevToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "prevToken" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "messageId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "messageId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "room" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "room" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "chatId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "chatId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "mediaId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "mediaId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "parentId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "parentId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "blogId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "blogId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "isAdminList" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "isAdminList" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "isFirstPage" } },
                { kind: "Field", name: { kind: "Name", value: "chatId" } },
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
                { kind: "Field", name: { kind: "Name", value: "prevToken" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "DirectMessage" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "inviteType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adminSenderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "DirectMessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DirectMessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DirectMessageQuery, DirectMessageQueryVariables>;
export const PostDirectMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "PostDirectMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MessageInput" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createDirectMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DirectMessage" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "inviteType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adminSenderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "DirectMessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DirectMessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  PostDirectMessageMutation,
  PostDirectMessageMutationVariables
>;
export const OnDirectMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnDirectMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onUserMessageCreatedByParticipant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "chatId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "chatId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DirectMessage" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "plainContent" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "inviteInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "status" } },
                { kind: "Field", name: { kind: "Name", value: "inviteType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "adminSenderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "DirectMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "DirectMessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "DirectMessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnDirectMessageSubscription,
  OnDirectMessageSubscriptionVariables
>;
export const ChatDetailsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChatDetails" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAChatInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "chatId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "chatId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Chat" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Chat" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatInfo" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "chatUserName" } },
          { kind: "Field", name: { kind: "Name", value: "chatLogo" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatDetailsQuery, ChatDetailsQueryVariables>;
export const ChatUsersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ChatUsers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAChatInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "chatId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "chatId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userList" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ChatUsersQuery, ChatUsersQueryVariables>;
export const StartChatDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "StartChat" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateNewChatInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewChat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<StartChatMutation, StartChatMutationVariables>;
export const CheckConversationStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "CheckConversationStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userIds" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "String" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "checkExistenceOfAChat" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userIds" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userIds" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CheckConversationStatusQuery,
  CheckConversationStatusQueryVariables
>;
export const GetTenantInviteInfoDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetTenantInviteInfo" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetTenantInviteInfoInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getTenantInviteInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "tenantInvites" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "message" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdBy" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetTenantInviteInfoQuery,
  GetTenantInviteInfoQueryVariables
>;
export const GetSpaceInviteInfoDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetSpaceInviteInfo" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceInviteInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getSpaceInviteInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "spaceInvites" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "tenantId" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "message" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "joinDate" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdBy" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetSpaceInviteInfoQuery,
  GetSpaceInviteInfoQueryVariables
>;
export const WithdrawInviteDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "WithdrawInvite" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "WithdrawInviteInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "withdrawInvite" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  WithdrawInviteMutation,
  WithdrawInviteMutationVariables
>;
export const AcceptRoomInviteDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AcceptRoomInvite" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "token" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "acceptRoomInvite" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "token" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "token" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AcceptRoomInviteMutation,
  AcceptRoomInviteMutationVariables
>;
export const CreateNewMeetForStreamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateNewMeetForStream" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "MeetForStreamInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewMeetForStream" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageMeetup" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragmentMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "meetupType" } },
                { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetNowEndTime" },
                },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragmentMeetup" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragmentMeetup" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateNewMeetForStreamMutation,
  CreateNewMeetForStreamMutationVariables
>;
export const OnCreateNewMeetupDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnCreateNewMeetup" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateNewMeetup" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "space" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "space" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "room" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "room" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageMeetup" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragmentMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "meetupType" } },
                { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetNowEndTime" },
                },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragmentMeetup" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragmentMeetup" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnCreateNewMeetupSubscription,
  OnCreateNewMeetupSubscriptionVariables
>;
export const EditAMeetForStreamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditAMeetForStream" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditMeetStreamInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editAMeetForStream" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageMeetup" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragmentMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "meetupType" } },
                { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetNowEndTime" },
                },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageMeetup" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragmentMeetup" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragmentMeetup" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  EditAMeetForStreamMutation,
  EditAMeetForStreamMutationVariables
>;
export const RemoveAMeetForStreamDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RemoveAMeetForStream" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "meetId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "removeAMeetForStream" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "meetId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "meetId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RemoveAMeetForStreamMutation,
  RemoveAMeetForStreamMutationVariables
>;
export const GetAScheduleMeetupInviteListDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAScheduleMeetupInviteList" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "meetId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAMeetInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "meetId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "meetId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                { kind: "Field", name: { kind: "Name", value: "meetupType" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "scheduleMeetMembers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "description" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "role" },
                            },
                          ],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meetingJoinStatus" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "messageSeen" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: {
                    kind: "Name",
                    value: "scheduleMemberAcceptanceChart",
                  },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "MAYBE" } },
                      { kind: "Field", name: { kind: "Name", value: "NO" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "WAITING" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "YES" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "invited" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAScheduleMeetupInviteListQuery,
  GetAScheduleMeetupInviteListQueryVariables
>;
export const CreateMeetInviteDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateMeetInvite" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateMeetInviteInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createMeetInvite" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "scheduleMeetMembers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "description" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "role" },
                            },
                          ],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meetingJoinStatus" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "messageSeen" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: {
                    kind: "Name",
                    value: "scheduleMemberAcceptanceChart",
                  },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "invited" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "YES" } },
                      { kind: "Field", name: { kind: "Name", value: "NO" } },
                      { kind: "Field", name: { kind: "Name", value: "MAYBE" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateMeetInviteMutation,
  CreateMeetInviteMutationVariables
>;
export const GetAMeetInfoGlobalDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAMeetInfoGlobal" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "MeetInfoGlobalInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAMeetInfoGlobal" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "scheduleMeetMembers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meetingJoinStatus" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAMeetInfoGlobalQuery,
  GetAMeetInfoGlobalQueryVariables
>;
export const UpdateUserMeetingJoinStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateUserMeetingJoinStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "MeetInfoGlobalInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateUserMeetingJoinStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "scheduleMeetMembers" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meetingJoinStatus" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateUserMeetingJoinStatusMutation,
  UpdateUserMeetingJoinStatusMutationVariables
>;
export const UpdateFirstNameLastNameOfMeetGuestDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateFirstNameLastNameOfMeetGuest" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: {
                kind: "Name",
                value: "UpdateFirstNameLastNameOfMeetGuest",
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateFirstNameLastNameOfMeetGuest" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateFirstNameLastNameOfMeetGuestMutation,
  UpdateFirstNameLastNameOfMeetGuestMutationVariables
>;
export const GetAMeetInfoByCodeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAMeetInfoByCode" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "code" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAMeetInfoByCode" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "code" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "code" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAMeetInfoByCodeQuery,
  GetAMeetInfoByCodeQueryVariables
>;
export const GetMeetUpListDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetMeetUpList" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetMeetUpsInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getMeetUpList" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "meetId" } },
                { kind: "Field", name: { kind: "Name", value: "startedTime" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "meetupType" } },
                { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetNowEndTime" },
                },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "messageId" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetMeetUpListQuery, GetMeetUpListQueryVariables>;
export const MentionsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Mentions" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "MentionsQueryInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listMentions" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Mention" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Mention" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MentionedMessages" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MentionsQuery, MentionsQueryVariables>;
export const GetUserMentionListDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetUserMentionList" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "MentionListFilter" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getUserMentionList" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetUserMentionListQuery,
  GetUserMentionListQueryVariables
>;
export const OnMentionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnMention" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "targetUserId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateMessageMentioned" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "space" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "space" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "targetUserId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "targetUserId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Mention" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Mention" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MentionedMessages" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnMentionSubscription,
  OnMentionSubscriptionVariables
>;
export const GetSpaceMuteStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetSpaceMuteStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "LeaveASpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getSpaceMuteStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetSpaceMuteStatusQuery,
  GetSpaceMuteStatusQueryVariables
>;
export const MuteASpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "MuteASpace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "LeaveASpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "muteASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MuteASpaceMutation, MuteASpaceMutationVariables>;
export const LeaveASpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "LeaveASpace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "LeaveASpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "leaveASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LeaveASpaceMutation, LeaveASpaceMutationVariables>;
export const GetMuteStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetMuteStatus" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getMuteStatus" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "mutedRoomList" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "mutedSpaceList" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "unMutedBlogList" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "unMutedMediaList" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "muteUserList" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "mutedRoomsWithSpace" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "room" } },
                      { kind: "Field", name: { kind: "Name", value: "space" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetMuteStatusQuery, GetMuteStatusQueryVariables>;
export const GetMediaMuteStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetMediaMuteStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getMediaMuteStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "mediaId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "mediaId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetMediaMuteStatusQuery,
  GetMediaMuteStatusQueryVariables
>;
export const ToggleMuteStatusForAMediaDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ToggleMuteStatusForAMedia" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "toggleMuteStatusForAMediaMediaId2" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "toggleMuteStatusForAMedia" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "mediaId" },
                value: {
                  kind: "Variable",
                  name: {
                    kind: "Name",
                    value: "toggleMuteStatusForAMediaMediaId2",
                  },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ToggleMuteStatusForAMediaMutation,
  ToggleMuteStatusForAMediaMutationVariables
>;
export const GetBlogMuteStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetBlogMuteStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "blogId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getBlogMuteStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "blogId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "blogId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetBlogMuteStatusQuery,
  GetBlogMuteStatusQueryVariables
>;
export const ToggleMuteStatusForABlogDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ToggleMuteStatusForABlog" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "toggleMuteStatusForABlogBlogId2" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "toggleMuteStatusForABlog" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "blogId" },
                value: {
                  kind: "Variable",
                  name: {
                    kind: "Name",
                    value: "toggleMuteStatusForABlogBlogId2",
                  },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ToggleMuteStatusForABlogMutation,
  ToggleMuteStatusForABlogMutationVariables
>;
export const GetUserMuteStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetUserMuteStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getUserMuteStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetUserMuteStatusQuery,
  GetUserMuteStatusQueryVariables
>;
export const MuteAUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "MuteAUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "muteAUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MuteAUserMutation, MuteAUserMutationVariables>;
export const NotificationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Notifications" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "NotificationInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listNotification" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Notification" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Notification" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Notification" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "tenant" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "meetups" } },
          { kind: "Field", name: { kind: "Name", value: "rooms" } },
          { kind: "Field", name: { kind: "Name", value: "participants" } },
          { kind: "Field", name: { kind: "Name", value: "saved" } },
          { kind: "Field", name: { kind: "Name", value: "mentions" } },
          { kind: "Field", name: { kind: "Name", value: "messages" } },
          { kind: "Field", name: { kind: "Name", value: "apps" } },
          { kind: "Field", name: { kind: "Name", value: "contents" } },
          { kind: "Field", name: { kind: "Name", value: "blogs" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<NotificationsQuery, NotificationsQueryVariables>;
export const OnNotificationDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnNotification" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "type" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "NotificationType" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateMessageNotification" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "space" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "space" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "type" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "type" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Notification" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Notification" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Notification" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "tenant" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "userId" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "meetups" } },
          { kind: "Field", name: { kind: "Name", value: "rooms" } },
          { kind: "Field", name: { kind: "Name", value: "participants" } },
          { kind: "Field", name: { kind: "Name", value: "saved" } },
          { kind: "Field", name: { kind: "Name", value: "mentions" } },
          { kind: "Field", name: { kind: "Name", value: "messages" } },
          { kind: "Field", name: { kind: "Name", value: "apps" } },
          { kind: "Field", name: { kind: "Name", value: "contents" } },
          { kind: "Field", name: { kind: "Name", value: "blogs" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnNotificationSubscription,
  OnNotificationSubscriptionVariables
>;
export const StatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Status" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getUsersStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: { kind: "IntValue", value: "100" },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "users" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<StatusQuery, StatusQueryVariables>;
export const SetUserStatusDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SetUserStatus" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "status" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "Boolean" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateUserStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "online" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "status" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "userId" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SetUserStatusMutation,
  SetUserStatusMutationVariables
>;
export const OnUserActivityDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnUserActivity" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onUpdateUserStatus" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "userId" } },
                { kind: "Field", name: { kind: "Name", value: "online" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnUserActivitySubscription,
  OnUserActivitySubscriptionVariables
>;
export const GetAllMembersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllMembers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "page" } },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "roomId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "searchTerm" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FileBundleSortEnum" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "chatId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllMembersOfASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "spaceId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "spaceId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "page" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "page" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "roomId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "roomId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: { kind: "IntValue", value: "10" },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "filter" },
                      value: {
                        kind: "ObjectValue",
                        fields: [
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "searchTerm" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "searchTerm" },
                            },
                          },
                        ],
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "sortBy" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "sortBy" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "chatId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "chatId" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "users" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        alias: { kind: "Name", value: "member" },
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "phoneNumber" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "timeZone" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "createdAt" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "roleType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "postCount" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetAllMembersQuery, GetAllMembersQueryVariables>;
export const MembersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Members" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetAllMembersOfASpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            alias: { kind: "Name", value: "getAllUsers" },
            name: { kind: "Name", value: "getAllMembersOfASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "users" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        alias: { kind: "Name", value: "member" },
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "timeZone" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "phoneNumber" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "createdAt" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "role" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MembersQuery, MembersQueryVariables>;
export const UserMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "UserMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "user" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listSingleUserMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: { kind: "IntValue", value: "50" },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "space" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "space" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "room" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "room" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "userId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "user" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "nextToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "nextToken" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
                { kind: "Field", name: { kind: "Name", value: "prevToken" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Message" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UserMessagesQuery, UserMessagesQueryVariables>;
export const RequestsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Requests" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetInviteInfoInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getInviteInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "invites" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        alias: { kind: "Name", value: "id" },
                        name: { kind: "Name", value: "_id" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                          ],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "inviteType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "status" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "seen" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "spaceType" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "roomId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "mediaVersion" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mediaInfo" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "_id" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "name" },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "shelfVersion" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "archiveInfo" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "archiveName",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "_id" },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RequestsQuery, RequestsQueryVariables>;
export const GetAllRoomsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllRooms" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetAllSpaceRoomInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllSpaceRooms" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Room" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Room" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "participantCount" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetAllRoomsQuery, GetAllRoomsQueryVariables>;
export const GetSpaceRoomByIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetSpaceRoomById" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceRoomByIdInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getSpaceRoomById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Room" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Room" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "participantCount" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetSpaceRoomByIdQuery,
  GetSpaceRoomByIdQueryVariables
>;
export const EditASpaceRoomDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditASpaceRoom" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditSpaceRoom" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editASpaceRoom" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Room" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Room" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "participantCount" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  EditASpaceRoomMutation,
  EditASpaceRoomMutationVariables
>;
export const GetARoomParticipantsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetARoomParticipants" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceRoomByIdInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getSpaceRoomById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "members" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "userId" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "email" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "phoneNumber" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "role" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "timeZone" },
                            },
                          ],
                        },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "roleType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "timeZone" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetARoomParticipantsQuery,
  GetARoomParticipantsQueryVariables
>;
export const CreateRoomDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateRoom" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateNewSpaceRoom" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewSpaceRoom" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Room" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Room" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "participantCount" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateRoomMutation, CreateRoomMutationVariables>;
export const DeleteSpaceRoomDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteSpaceRoom" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceRoomByIdInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteSpaceRoom" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteSpaceRoomMutation,
  DeleteSpaceRoomMutationVariables
>;
export const TogglePinMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "TogglePinMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "togglePinMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TogglePinMessageMutation,
  TogglePinMessageMutationVariables
>;
export const SavedMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SavedMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "PinQueryInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listPinMessages" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "content" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "senderInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SavedMessagesQuery, SavedMessagesQueryVariables>;
export const CreateArchiveDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateArchive" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateNewSpaceArchive" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewSpaceArchive" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Shelf" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ShelfDetail" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SimpleSpaceArchive" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "archiveName" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "files" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Shelf" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ShelfVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          { kind: "Field", name: { kind: "Name", value: "hasAccess" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "settings" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "archiveAccess" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ShelfDetail" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateArchiveMutation,
  CreateArchiveMutationVariables
>;
export const EditShelfDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditShelf" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditSpaceArchive" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editSpaceArchive" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Shelf" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ShelfDetail" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SimpleSpaceArchive" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "archiveName" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "files" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Shelf" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ShelfVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          { kind: "Field", name: { kind: "Name", value: "hasAccess" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "settings" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "archiveAccess" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ShelfDetail" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EditShelfMutation, EditShelfMutationVariables>;
export const DeleteShelfDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteShelf" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "DeleteSpaceArchiveInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteSpaceArchive" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DeleteShelfMutation, DeleteShelfMutationVariables>;
export const GetArchivesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetArchives" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetAllSpaceBlogInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllSpaceArchives" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Shelf" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ShelfDetail" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SimpleSpaceArchive" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "archiveName" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "files" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Shelf" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ShelfVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          { kind: "Field", name: { kind: "Name", value: "hasAccess" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "settings" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "archiveAccess" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ShelfDetail" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetArchivesQuery, GetArchivesQueryVariables>;
export const GetArchiveDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetArchive" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "archiveId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getASpaceArchiveById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceArchiveId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "archiveId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Shelf" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "ShelfDetail" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SimpleSpaceArchive" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "archiveName" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "files" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Shelf" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ShelfVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          { kind: "Field", name: { kind: "Name", value: "hasAccess" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "settings" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "archiveAccess" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "ShelfDetail" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetArchiveQuery, GetArchiveQueryVariables>;
export const ShelfContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ShelfContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "limit" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "Float" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "archiveId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "sortBy" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "FileBundleSortEnum" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaType" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MediaTypeEnum" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "searchTerm" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileType" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "tags" } },
          type: {
            kind: "ListType",
            type: {
              kind: "NonNullType",
              type: {
                kind: "NamedType",
                name: { kind: "Name", value: "String" },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllMediaDataByArchiveId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "archiveId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "archiveId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "limit" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "filter" },
                      value: {
                        kind: "ObjectValue",
                        fields: [
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "mediaType" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "mediaType" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "searchTerm" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "searchTerm" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "fileType" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "fileType" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "userId" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "userId" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "tags" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "tags" },
                            },
                          },
                        ],
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "sortBy" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "sortBy" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "nextToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "nextToken" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "mediaData" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "MediaWithVersion" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaContent" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          { kind: "Field", name: { kind: "Name", value: "hash" } },
          { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "customThumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "linkType" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "tags" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "videoMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "platform" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "favicon" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pricing" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "cost" } },
                { kind: "Field", name: { kind: "Name", value: "currency" } },
                { kind: "Field", name: { kind: "Name", value: "discount" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaWithVersion" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "access" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaContent" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ShelfContentQuery, ShelfContentQueryVariables>;
export const AddOrRemoveContentsToASpaceArchiveDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AddOrRemoveContentsToASpaceArchive" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: {
                kind: "Name",
                value: "AddOrRemoveBlogsToASpaceArchiveInput",
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addOrRemoveContentsToASpaceArchive" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AddOrRemoveContentsToASpaceArchiveMutation,
  AddOrRemoveContentsToASpaceArchiveMutationVariables
>;
export const CreateNewMediaDataDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateNewMediaData" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "NewMediaDataInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewMediaData" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "mediaData" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "MediaWithVersion" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaContent" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          { kind: "Field", name: { kind: "Name", value: "hash" } },
          { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "customThumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "linkType" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "tags" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "videoMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "platform" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "favicon" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pricing" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "cost" } },
                { kind: "Field", name: { kind: "Name", value: "currency" } },
                { kind: "Field", name: { kind: "Name", value: "discount" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaWithVersion" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "access" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaContent" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateNewMediaDataMutation,
  CreateNewMediaDataMutationVariables
>;
export const EditAMediaDataDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditAMediaData" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditMediaFileInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editAMediaData" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaWithVersion" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaContent" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          { kind: "Field", name: { kind: "Name", value: "hash" } },
          { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "customThumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "linkType" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "tags" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "videoMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "platform" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "favicon" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pricing" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "cost" } },
                { kind: "Field", name: { kind: "Name", value: "currency" } },
                { kind: "Field", name: { kind: "Name", value: "discount" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaWithVersion" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "access" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaContent" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  EditAMediaDataMutation,
  EditAMediaDataMutationVariables
>;
export const DeleteMediaDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteMedia" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "RemoveAVersionFromShelfInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "removeAVersionFromShelf" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DeleteMediaMutation, DeleteMediaMutationVariables>;
export const LinkPreviewDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "LinkPreview" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "link" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "linkPreview" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "link" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "link" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                { kind: "Field", name: { kind: "Name", value: "linkType" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LinkPreviewQuery, LinkPreviewQueryVariables>;
export const MediaVersionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MediaVersion" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaVersionId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAMediaVersionData" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "mediaVersionId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "mediaVersionId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaWithVersion" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaContent" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          { kind: "Field", name: { kind: "Name", value: "hash" } },
          { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "customThumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "linkType" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "tags" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "videoMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "platform" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "favicon" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pricing" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "cost" } },
                { kind: "Field", name: { kind: "Name", value: "currency" } },
                { kind: "Field", name: { kind: "Name", value: "discount" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaWithVersion" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaVersion" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "access" } },
          { kind: "Field", name: { kind: "Name", value: "accessStatus" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "groupIds" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "groupName" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaContent" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MediaVersionQuery, MediaVersionQueryVariables>;
export const GetAMediaDataDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAMediaData" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAMediaData" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "mediaId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "mediaId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MediaContent" },
                },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "averageRatings" },
                },
                { kind: "Field", name: { kind: "Name", value: "myRating" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "ratingsCount" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "totalRatings" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "access" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "mediaType" } },
                { kind: "Field", name: { kind: "Name", value: "linkType" } },
                { kind: "Field", name: { kind: "Name", value: "blogId" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
                { kind: "Field", name: { kind: "Name", value: "location" } },
                { kind: "Field", name: { kind: "Name", value: "size" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "customThumbnail" },
                },
                { kind: "Field", name: { kind: "Name", value: "tags" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "groupIds" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "groupName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "pricing" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "cost" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "currency" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "discount" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MediaContent" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          { kind: "Field", name: { kind: "Name", value: "hash" } },
          { kind: "Field", name: { kind: "Name", value: "thumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "location" } },
          { kind: "Field", name: { kind: "Name", value: "size" } },
          { kind: "Field", name: { kind: "Name", value: "customThumbnail" } },
          { kind: "Field", name: { kind: "Name", value: "linkType" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "averageRatings" } },
          { kind: "Field", name: { kind: "Name", value: "myRating" } },
          { kind: "Field", name: { kind: "Name", value: "ratingsCount" } },
          { kind: "Field", name: { kind: "Name", value: "totalRatings" } },
          { kind: "Field", name: { kind: "Name", value: "tags" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "audioMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "videoMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "duration" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "platform" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "favicon" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "pricing" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "cost" } },
                { kind: "Field", name: { kind: "Name", value: "currency" } },
                { kind: "Field", name: { kind: "Name", value: "discount" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetAMediaDataQuery, GetAMediaDataQueryVariables>;
export const AddMediaRatingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AddMediaRating" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "AddMediaRatingInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "addMediaRating" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "totalRatings" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "ratingsCount" },
                },
                { kind: "Field", name: { kind: "Name", value: "myRating" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "averageRatings" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AddMediaRatingMutation,
  AddMediaRatingMutationVariables
>;
export const GetAllMediaTagsForAArchiveDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllMediaTagsForAArchive" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceArchiveId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllMediaTagsForAArchive" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceArchiveId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceArchiveId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAllMediaTagsForAArchiveQuery,
  GetAllMediaTagsForAArchiveQueryVariables
>;
export const GetAllMembersOfAContentDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllMembersOfAContent" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetAllMembersOfAContent" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllMembersOfAContent" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAllMembersOfAContentQuery,
  GetAllMembersOfAContentQueryVariables
>;
export const SpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Space" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getSpaceById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Space" },
                },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "accessStatus" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "hubSettingInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "settings" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "spaceAccess" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "profileVisibility",
                              },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "directMessage",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "directMeet" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "location" },
                                  },
                                  {
                                    kind: "Field",
                                    name: { kind: "Name", value: "isTurnedOn" },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "latestPostAndContent",
                                    },
                                  },
                                ],
                              },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "participantAccess",
                              },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "creatingRoom",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "invitingParticipants",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "publishingPosts",
                                    },
                                  },
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "libraryCollection",
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "meetupSolutions" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "broadCast" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "meet" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meetings" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "webinars" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Space" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "banner" },
            name: { kind: "Name", value: "discoveryImage" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpaceQuery, SpaceQueryVariables>;
export const GlobalSpacesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GlobalSpaces" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllSpacesGlobal" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "spaces" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "SpaceDiscovery" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpaceDiscovery" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "members" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GlobalSpacesQuery, GlobalSpacesQueryVariables>;
export const GlobalUserSpacesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GlobalUserSpaces" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllSpaces" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "spaces" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "SpaceDiscovery" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpaceDiscovery" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "hubSettingInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "members" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "email" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GlobalUserSpacesQuery,
  GlobalUserSpacesQueryVariables
>;
export const GetAllRecentSpacesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllRecentSpaces" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllRecentEntities" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "total" } },
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "spaces" },
                  name: { kind: "Name", value: "entities" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "entityType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "image" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "hash" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "memberCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "room" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "space" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "slug" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAllRecentSpacesQuery,
  GetAllRecentSpacesQueryVariables
>;
export const UpdateLastSpaceAccessDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateLastSpaceAccess" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateLastSpaceAccess" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  UpdateLastSpaceAccessMutation,
  UpdateLastSpaceAccessMutationVariables
>;
export const MySpacesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MySpaces" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getMySpaces" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Space" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Space" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "banner" },
            name: { kind: "Name", value: "discoveryImage" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MySpacesQuery, MySpacesQueryVariables>;
export const MySpaceCountDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MySpaceCount" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "getMySpacesCount" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MySpaceCountQuery, MySpaceCountQueryVariables>;
export const CreateSpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateSpace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateNewSpace" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewSpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Space" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Space" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "banner" },
            name: { kind: "Name", value: "discoveryImage" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateSpaceMutation, CreateSpaceMutationVariables>;
export const EditSpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditSpace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "data" } },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditSpace" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "data" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Space" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Space" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          {
            kind: "Field",
            alias: { kind: "Name", value: "banner" },
            name: { kind: "Name", value: "discoveryImage" },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "image" },
            name: { kind: "Name", value: "spaceImage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EditSpaceMutation, EditSpaceMutationVariables>;
export const RemoveSpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RemoveSpace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "removeASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RemoveSpaceMutation, RemoveSpaceMutationVariables>;
export const JoinSpaceDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "JoinSpace" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "joinASpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<JoinSpaceMutation, JoinSpaceMutationVariables>;
export const GetSpaceEmbedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetSpaceEmbed" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getSpaceById" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetSpaceEmbedQuery, GetSpaceEmbedQueryVariables>;
export const GetAllSpacesForAdminDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetAllSpacesForAdmin" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllSpacesForAdmin" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "spaces" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "slug" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceType" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "participantCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "visitationCount" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetAllSpacesForAdminQuery,
  GetAllSpacesForAdminQueryVariables
>;
export const GetASpaceHubSettingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetASpaceHubSetting" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SpaceHubSettingInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getASpaceHubSetting" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "embeddedCode" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "link" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "participantAccess" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "creatingMeetups" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "creatingRoom" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "invitingParticipants",
                              },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "libraryCollection",
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "publishingPosts" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "app" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "profileVisibility" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "directMeet" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "directMessage" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "isTurnedOn" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "latestPostAndContent",
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "enablingAddingMembers" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetASpaceHubSettingQuery,
  GetASpaceHubSettingQueryVariables
>;
export const EditAHubSettingDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditAHubSetting" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditAHubSettingInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editAHubSetting" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "settings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "embeddedCode" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "link" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "participantAccess" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "creatingMeetups" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "creatingRoom" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "invitingParticipants",
                              },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "libraryCollection",
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "publishingPosts" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "app" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "profileVisibility" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "directMeet" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "directMessage" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "isTurnedOn" },
                            },
                            {
                              kind: "Field",
                              name: {
                                kind: "Name",
                                value: "latestPostAndContent",
                              },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                          ],
                        },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "spaceAccess" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "enablingAddingMembers" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  EditAHubSettingMutation,
  EditAHubSettingMutationVariables
>;
export const MySpaceListDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "MySpaceList" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getMySpaces" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "SpaceList" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpaceList" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MySpaceListQuery, MySpaceListQueryVariables>;
export const RecommendedSpaceListDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "RecommendedSpaceList" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "GetSpaceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getAllSpaces" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "spaces" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "SpaceList" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "accessStatus" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "hubSettingInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "settings" },
                              selectionSet: {
                                kind: "SelectionSet",
                                selections: [
                                  {
                                    kind: "Field",
                                    name: {
                                      kind: "Name",
                                      value: "spaceAccess",
                                    },
                                  },
                                ],
                              },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "SpaceList" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Space" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  RecommendedSpaceListQuery,
  RecommendedSpaceListQueryVariables
>;
export const CreateTenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateTenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateNewTenantInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewTenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "ownerInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateTenantMutation,
  CreateTenantMutationVariables
>;
export const CreateNewTenantUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateNewTenantUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateNewTenantUserInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewTenantUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateNewTenantUserMutation,
  CreateNewTenantUserMutationVariables
>;
export const TenantGlobalInfoDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TenantGlobalInfo" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getATenantByTenantIdGlobal" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "tenantId" } },
                { kind: "Field", name: { kind: "Name", value: "tenantName" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TenantGlobalInfoQuery,
  TenantGlobalInfoQueryVariables
>;
export const TenantMetaInfoDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TenantMetaInfo" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getATenantByTenantIdGlobal" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "tenantName" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "logo" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TenantMetaInfoQuery, TenantMetaInfoQueryVariables>;
export const GetATenantByTenantIdDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetATenantByTenantId" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getATenantByTenantId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "tenantName" } },
                { kind: "Field", name: { kind: "Name", value: "tenantId" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "logo" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "primaryColor" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "secondaryColor" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "replyToEmail" },
                },
                { kind: "Field", name: { kind: "Name", value: "banner" } },
                { kind: "Field", name: { kind: "Name", value: "hubCover" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetATenantByTenantIdQuery,
  GetATenantByTenantIdQueryVariables
>;
export const TenantSummaryDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TenantSummary" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getATenantByTenantId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "tenantName" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TenantSummaryQuery, TenantSummaryQueryVariables>;
export const EditATenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditATenant" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditTenant" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editATenant" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EditATenantMutation, EditATenantMutationVariables>;
export const ListUserTenantInfoDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ListUserTenantInfo" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "email" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listUserTenantInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "email" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "email" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "banner" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "lastVisit" } },
                { kind: "Field", name: { kind: "Name", value: "logo" } },
                { kind: "Field", name: { kind: "Name", value: "tenantId" } },
                { kind: "Field", name: { kind: "Name", value: "tenantName" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "tenantPackage" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "totalMembers" },
                },
                { kind: "Field", name: { kind: "Name", value: "userRole" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ListUserTenantInfoQuery,
  ListUserTenantInfoQueryVariables
>;
export const FilterUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "FilterUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UserFilterInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "filterUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "users" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "email" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "location" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "phoneNumber" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "role" } },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "total" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilterServer" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "dynamicFilterClient" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FilterUserQuery, FilterUserQueryVariables>;
export const AcceptTenantInviteDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AcceptTenantInvite" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "token" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "acceptTenantInvite" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "token" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "token" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AcceptTenantInviteMutation,
  AcceptTenantInviteMutationVariables
>;
export const AcceptSpaceInviteDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "AcceptSpaceInvite" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "token" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "acceptSpaceInvite" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "token" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "token" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  AcceptSpaceInviteMutation,
  AcceptSpaceInviteMutationVariables
>;
export const GetUsersForSpaceInviteListDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "getUsersForSpaceInviteList" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "UsersForSpaceInviteListInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getUsersForSpaceInviteList" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetUsersForSpaceInviteListQuery,
  GetUsersForSpaceInviteListQueryVariables
>;
export const TenantEditThemeDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "TenantEditTheme" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getATenantByTenantIdGlobal" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  TenantEditThemeQuery,
  TenantEditThemeQueryVariables
>;
export const SpaceMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SpaceMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "user" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "prevToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "order" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MessageOrderType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "receiver" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "parentId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "blogId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "meetId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "getPastMeetUp" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "Boolean" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "meetFilter" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MeetFilterInput" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listMessagesForSpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: { kind: "IntValue", value: "20" },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "order" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "order" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "space" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "space" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "userId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "user" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "nextToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "nextToken" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "prevToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "prevToken" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "messageId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "messageId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "room" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "room" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "receiverId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "receiver" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "mediaId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "mediaId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "parentId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "parentId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "blogId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "blogId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "meetId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "meetId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "getPastMeetUp" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "getPastMeetUp" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "meetFilter" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "meetFilter" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
                { kind: "Field", name: { kind: "Name", value: "prevToken" } },
                { kind: "Field", name: { kind: "Name", value: "isFirstPage" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "blogInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "averageRatings" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "myRating" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ratingsCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "totalRatings" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "title" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "mediaInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "averageRatings" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "myRating" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "ratingsCount" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "totalRatings" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "mediaType" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "thumbnail" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "customThumbnail" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "linkType" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Message" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpaceMessageQuery, SpaceMessageQueryVariables>;
export const OnSpaceMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnSpaceMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateMessageBySpaceId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "space" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "space" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Message" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnSpaceMessageSubscription,
  OnSpaceMessageSubscriptionVariables
>;
export const OnHubMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnHubMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "receiverId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "tenantId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateHomeMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "receiverId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "receiverId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "tenantId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "tenantId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Message" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnHubMessageSubscription,
  OnHubMessageSubscriptionVariables
>;
export const CreatePostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreatePost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MessageInput" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Message" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreatePostMutation, CreatePostMutationVariables>;
export const EditPostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "EditPost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditMessageInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "editAMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Message" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Content" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "MediaDataType" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "url" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "downloadUrl" } },
          { kind: "Field", name: { kind: "Name", value: "loading" } },
          { kind: "Field", name: { kind: "Name", value: "type" } },
          { kind: "Field", name: { kind: "Name", value: "mediaType" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "linkMetaData" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "canEmbed" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "platform" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "favicon" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MeetupFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "BasicMeetup" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "meetId" } },
          { kind: "Field", name: { kind: "Name", value: "startedTime" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "participants" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "meetupType" } },
          { kind: "Field", name: { kind: "Name", value: "meetStatus" } },
          { kind: "Field", name: { kind: "Name", value: "meetNowEndTime" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "_id" } },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "EmojiFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Emoji" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "emoji" } },
          { kind: "Field", name: { kind: "Name", value: "emojiCode" } },
          { kind: "Field", name: { kind: "Name", value: "image" } },
          { kind: "Field", name: { kind: "Name", value: "skinTone" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "userList" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "userId" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "MessageFragment" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "mediaId" } },
          { kind: "Field", name: { kind: "Name", value: "blogId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
          { kind: "Field", name: { kind: "Name", value: "chatId" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "privateMessageReceivers" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "isInMeet" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "links" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Content" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "spaceInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "spaceType" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "roomInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "slug" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "meetInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MeetupFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replySiblingParentId" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "firstName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "lastName" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "isInMeet" },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "emojis" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "EmojiFragment" },
                },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "blogInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "archiveInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "archiveName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "mediaInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "chatInfo" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "chatUserName" },
                },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "tenantId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "inheritance" },
            directives: [
              { kind: "Directive", name: { kind: "Name", value: "client" } },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "source" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
                { kind: "Field", name: { kind: "Name", value: "breadcrumb" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "FragmentSpread",
            name: { kind: "Name", value: "MessageFragment" },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "replies" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "MessageFragment" },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<EditPostMutation, EditPostMutationVariables>;
export const DeleteAMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeleteAMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "deleteAMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "messageId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "messageId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  DeleteAMessageMutation,
  DeleteAMessageMutationVariables
>;
export const ToggleReactionDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "ToggleReaction" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "AddEmojiInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            alias: { kind: "Name", value: "toggleReaction" },
            name: { kind: "Name", value: "addEmojis" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  ToggleReactionMutation,
  ToggleReactionMutationVariables
>;
export const SearchMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SearchMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "space" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "user" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "prevToken" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "order" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MessageOrderType" },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "messageId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: { kind: "Variable", name: { kind: "Name", value: "room" } },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "receiver" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "searchTerm" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "fileType" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "mediaType" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "MediaTypeEnum" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listMessagesForSpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "limit" },
                      value: { kind: "IntValue", value: "20" },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "order" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "order" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "space" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "space" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "userId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "user" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "nextToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "nextToken" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "prevToken" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "prevToken" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "messageId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "messageId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "room" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "room" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "receiverId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "receiver" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "filter" },
                      value: {
                        kind: "ObjectValue",
                        fields: [
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "searchTerm" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "searchTerm" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "fileType" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "fileType" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "userId" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "userId" },
                            },
                          },
                          {
                            kind: "ObjectField",
                            name: { kind: "Name", value: "mediaType" },
                            value: {
                              kind: "Variable",
                              name: { kind: "Name", value: "mediaType" },
                            },
                          },
                        ],
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "content" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "senderInfo" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "firstName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "lastName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "displayName" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SearchMessageQuery, SearchMessageQueryVariables>;
export const UserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "User" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getUserInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "email" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
                { kind: "Field", name: { kind: "Name", value: "role" } },
                { kind: "Field", name: { kind: "Name", value: "location" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "timeZone" } },
                { kind: "Field", name: { kind: "Name", value: "postCount" } },
                { kind: "Field", name: { kind: "Name", value: "phoneNumber" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UserQuery, UserQueryVariables>;
export const IdentifyUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "IdentifyUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CheckUserExistenceInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "checkUserExistence" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<IdentifyUserQuery, IdentifyUserQueryVariables>;
export const UpdateUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "UpdateUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "EditUser" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "updateUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UpdateUserMutation, UpdateUserMutationVariables>;
export const CreateInviteDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateInvite" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "ListType",
              type: {
                kind: "NonNullType",
                type: {
                  kind: "NamedType",
                  name: { kind: "Name", value: "NewInviteInput" },
                },
              },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewInvite" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateInviteMutation,
  CreateInviteMutationVariables
>;
export const CreateTenantUserDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "CreateTenantUser" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "CreateUserInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createNewUser" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  CreateTenantUserMutation,
  CreateTenantUserMutationVariables
>;
export const SpaceRoleDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "SpaceRole" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getMySpaceRole" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpaceRoleQuery, SpaceRoleQueryVariables>;
export const RemoveUsersDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "RemoveUsers" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "RemoveUsersInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "removeUsers" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "input" },
                },
              },
            ],
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RemoveUsersMutation, RemoveUsersMutationVariables>;
export const UserNameDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "UserName" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "userId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "getUserInfo" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "userId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "userId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<UserNameQuery, UserNameQueryVariables>;
