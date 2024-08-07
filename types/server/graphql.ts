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

export type AcceptTenantInviteInput = {
  email: Scalars["String"]["input"];
  inviteId: Scalars["String"]["input"];
  tenantId: Scalars["String"]["input"];
};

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

export type BasicRoom = {
  __typename?: "BasicRoom";
  _id?: Maybe<Scalars["ID"]["output"]>;
  name: Scalars["String"]["output"];
  slug: Scalars["String"]["output"];
};

export type BasicRoomInput = {
  _id?: InputMaybe<Scalars["ID"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
};

export type BasicSpace = {
  __typename?: "BasicSpace";
  _id: Scalars["ID"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  name: Scalars["String"]["output"];
  slug: Scalars["String"]["output"];
  spaceType: Scalars["String"]["output"];
  updatedAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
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

export type BetweenObjet = {
  from: Scalars["String"]["input"];
  to: Scalars["String"]["input"];
};

export type ChatList = {
  __typename?: "ChatList";
  nextToken?: Maybe<Scalars["String"]["output"]>;
  participants: Array<ChatParticipant>;
  tenantId?: Maybe<Scalars["String"]["output"]>;
};

export type ChatParticipant = {
  __typename?: "ChatParticipant";
  message?: Maybe<Message>;
  space?: Maybe<Scalars["String"]["output"]>;
  spaceInfo?: Maybe<BasicSpace>;
  targetUserId?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
  userProfile?: Maybe<UserProfile>;
};

export type ChatUsersQueryInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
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

export type CreateEditGroup = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  dynamicFilter?: InputMaybe<DynamicFilterInput>;
  groupName?: InputMaybe<Scalars["String"]["input"]>;
  items?: InputMaybe<Array<InputMaybe<Scalars["String"]["input"]>>>;
  liveFilters?: InputMaybe<Scalars["Boolean"]["input"]>;
};

export type CreateEditMediaFileInput = {
  access?: InputMaybe<SpaceAccessEnum>;
  customThumbnail?: InputMaybe<Scalars["String"]["input"]>;
  /**  1 */
  description?: InputMaybe<Scalars["String"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  pricing?: InputMaybe<MediaPricingInput>;
  tags?: InputMaybe<Array<Scalars["String"]["input"]>>;
};

export type CreateEditMeetup = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  meetupDateString?: InputMaybe<Scalars["String"]["input"]>;
  meetupDuration?: InputMaybe<Scalars["Float"]["input"]>;
  meetupName?: InputMaybe<Scalars["String"]["input"]>;
  meetupTime?: InputMaybe<Scalars["String"]["input"]>;
  recording?: InputMaybe<Recording>;
};

export type CreateEditSpace = {
  accessTo?: InputMaybe<AccessToType>;
  createdAtStringType?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  duration?: InputMaybe<Scalars["Float"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["Boolean"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  isEnabledJoin?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPublishedToDiscovery?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetupSolutions?: InputMaybe<MeetupSolutionsInput>;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  participantsSettings?: InputMaybe<ParticipantsSettingsInput>;
  requestAccess?: InputMaybe<Scalars["Boolean"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceAccess?: InputMaybe<SpaceAccessEnum>;
  spaceImage?: InputMaybe<ImageInput>;
  spaceType?: InputMaybe<SpaceType>;
  streamSettings?: InputMaybe<StreamSettingsInput>;
  tickets?: InputMaybe<Array<EventTicket>>;
  userIds?: InputMaybe<Array<InviteUserWhileCreatingSpaceInput>>;
};

export type CreateEditSpaceArchive = {
  archiveName?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  files?: InputMaybe<Array<Scalars["String"]["input"]>>;
  icon?: InputMaybe<Scalars["String"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  spaceBlogs?: InputMaybe<Array<Scalars["ID"]["input"]>>;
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
  accessTo?: InputMaybe<AccessToType>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["Boolean"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  isEnabledJoin?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPublishedToDiscovery?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetupSolutions?: InputMaybe<MeetupSolutionsInput>;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  participantsSettings?: InputMaybe<ParticipantsSettingsInput>;
  requestAccess?: InputMaybe<Scalars["Boolean"]["input"]>;
  roomAccess?: InputMaybe<SpaceAccessEnum>;
  roomImage?: InputMaybe<ImageInput>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  streamSettings?: InputMaybe<StreamSettingsInput>;
  userIds?: InputMaybe<Array<InviteUserWhileCreatingSpaceInput>>;
};

export type CreateEditTenant = {
  banner?: InputMaybe<Scalars["String"]["input"]>;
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
};

export type CreateNewMeetupInput = {
  createdBy?: InputMaybe<Scalars["ID"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  meetupDate?: InputMaybe<Scalars["AWSDateTime"]["input"]>;
  meetupDateString: Scalars["String"]["input"];
  meetupDuration: Scalars["Float"]["input"];
  meetupName: Scalars["String"]["input"];
  meetupTime: Scalars["String"]["input"];
  recording: Recording;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  tenantId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type CreateNewSpace = {
  accessTo?: InputMaybe<AccessToType>;
  createdAtStringType?: InputMaybe<Scalars["String"]["input"]>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  duration?: InputMaybe<Scalars["Float"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["Boolean"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  isEnabledJoin?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPublishedToDiscovery?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetupSolutions: MeetupSolutionsInput;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name: Scalars["String"]["input"];
  participantsSettings?: InputMaybe<ParticipantsSettingsInput>;
  requestAccess?: InputMaybe<Scalars["Boolean"]["input"]>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceAccess?: InputMaybe<SpaceAccessEnum>;
  spaceImage?: InputMaybe<ImageInput>;
  spaceType: SpaceType;
  streamSettings?: InputMaybe<StreamSettingsInput>;
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
  tickets?: InputMaybe<Array<EventTicket>>;
  userIds?: InputMaybe<Array<InviteUserWhileCreatingSpaceInput>>;
};

export type CreateNewSpaceArchive = {
  /**  note */
  archiveName: Scalars["String"]["input"];
  archiveSlug?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  files?: InputMaybe<Array<Scalars["String"]["input"]>>;
  icon?: InputMaybe<Scalars["String"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  roomId?: InputMaybe<Scalars["ID"]["input"]>;
  roomSlug?: InputMaybe<Scalars["String"]["input"]>;
  spaceBlogs?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
  spaceSlug: Scalars["String"]["input"];
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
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
  accessTo?: InputMaybe<AccessToType>;
  createdBy?: InputMaybe<Scalars["String"]["input"]>;
  description?: InputMaybe<Scalars["String"]["input"]>;
  discoveryImage?: InputMaybe<Scalars["String"]["input"]>;
  duration?: InputMaybe<Scalars["Float"]["input"]>;
  enablingAddingMembers?: InputMaybe<Scalars["Boolean"]["input"]>;
  groupIds?: InputMaybe<Array<Scalars["ID"]["input"]>>;
  isEnabledJoin?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPrivate?: InputMaybe<Scalars["Boolean"]["input"]>;
  isPublishedToDiscovery?: InputMaybe<Scalars["Boolean"]["input"]>;
  meetupSolutions: MeetupSolutionsInput;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name: Scalars["String"]["input"];
  participantsSettings?: InputMaybe<ParticipantsSettingsInput>;
  requestAccess?: InputMaybe<Scalars["Boolean"]["input"]>;
  roomAccess?: InputMaybe<SpaceAccessEnum>;
  roomImage?: InputMaybe<ImageInput>;
  slug?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  spaceSlug: Scalars["String"]["input"];
  streamSettings?: InputMaybe<StreamSettingsInput>;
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
  chatId?: InputMaybe<Scalars["String"]["input"]>;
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

export type DynamicFilterInput = {
  dynamicFilterClient: Scalars["String"]["input"];
  dynamicFilterServer: Scalars["String"]["input"];
};

export type DynamicFilterType = {
  __typename?: "DynamicFilterType";
  dynamicFilterClient: Scalars["String"]["output"];
  dynamicFilterServer: Scalars["String"]["output"];
};

export type EditGroup = {
  editableObject: CreateEditGroup;
  slug: Scalars["String"]["input"];
};

export type EditMediaFileInput = {
  editId: Scalars["String"]["input"];
  editableObject: CreateEditMediaFileInput;
};

export type EditMeetup = {
  editableObject: CreateEditMeetup;
  slug: Scalars["String"]["input"];
};

export type EditMessageInput = {
  _id: Scalars["String"]["input"];
  content: Scalars["String"]["input"];
  files?: InputMaybe<Array<FileInput>>;
  images?: InputMaybe<Array<InputMaybe<ImageInput>>>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  linkData?: InputMaybe<LinkData>;
  mentions?: InputMaybe<Array<Scalars["String"]["input"]>>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  replySiblingId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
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
  archiveId: Scalars["String"]["input"];
  archiveName?: InputMaybe<Scalars["String"]["input"]>;
  archiveSlug?: InputMaybe<Scalars["String"]["input"]>;
  icon?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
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

export type Emoji = {
  __typename?: "Emoji";
  emoji: Scalars["String"]["output"];
  emojiCode: Scalars["String"]["output"];
  emojiCount?: Maybe<Scalars["Float"]["output"]>;
  image: Scalars["String"]["output"];
  name: Scalars["String"]["output"];
  skinTone: Scalars["String"]["output"];
  userList?: Maybe<Array<EmojiUserList>>;
};

export type EmojiUserList = {
  __typename?: "EmojiUserList";
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  userId: Member;
};

export type Entity = Member | Space;

export type EventTicket = {
  meetups?: InputMaybe<Array<Scalars["String"]["input"]>>;
  name: Scalars["String"]["input"];
  price?: InputMaybe<Scalars["Float"]["input"]>;
  quantity?: InputMaybe<Scalars["Float"]["input"]>;
  rooms?: InputMaybe<Array<Scalars["ID"]["input"]>>;
};

export type EventTicketType = {
  __typename?: "EventTicketType";
  _id: Scalars["String"]["output"];
  meetups?: Maybe<Array<Scalars["String"]["output"]>>;
  name: Scalars["String"]["output"];
  price?: Maybe<Scalars["Float"]["output"]>;
  quantity?: Maybe<Scalars["Float"]["output"]>;
  rooms?: Maybe<Array<SimpleSpaceRoom>>;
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
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export enum FileBundleSortEnum {
  Ascending = "ASCENDING",
  Descending = "DESCENDING",
  NewFirst = "NEW_FIRST",
  OldFirst = "OLD_FIRST",
}

export type FileInfo = {
  __typename?: "FileInfo";
  _id?: Maybe<Scalars["String"]["output"]>;
  chatId?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  file: FileType;
  messageId?: Maybe<Scalars["String"]["output"]>;
  room?: Maybe<Scalars["String"]["output"]>;
  roomInfo?: Maybe<BasicRoom>;
  senderInfo?: Maybe<UserProfile>;
  spaceInfo?: Maybe<BasicSpace>;
};

export type FileInput = {
  downloadUrl?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  thumbnail?: InputMaybe<Scalars["String"]["input"]>;
  type: Scalars["String"]["input"];
  url: Scalars["String"]["input"];
};

export type FileType = {
  __typename?: "FileType";
  _id?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  thumbnail?: Maybe<Scalars["String"]["output"]>;
  type: Scalars["String"]["output"];
  url: Scalars["String"]["output"];
};

export type FilterInviteInput = {
  inviteRole?: InputMaybe<Array<RoleType>>;
  inviteSentDate?: InputMaybe<JoinDateFilterObject>;
  searchText?: InputMaybe<Scalars["String"]["input"]>;
  status?: InputMaybe<Array<InviteStatusType>>;
};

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
};

export type GetAllMembersOfASpaceInput = {
  filter?: InputMaybe<FileBundleFilter>;
  forFacilitators?: InputMaybe<Scalars["Boolean"]["input"]>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  spaceId: Scalars["String"]["input"];
};

export type GetAllSpaceBlogInput = {
  filter?: InputMaybe<FileBundleFilter>;
  limit?: InputMaybe<Scalars["Float"]["input"]>;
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

export type GetSpaceInput = {
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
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

export type Group = {
  __typename?: "Group";
  _id: Scalars["ID"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  createdBy?: Maybe<Member>;
  description?: Maybe<Scalars["String"]["output"]>;
  dynamicFilter?: Maybe<DynamicFilterType>;
  groupName: Scalars["String"]["output"];
  itemCount?: Maybe<Scalars["Float"]["output"]>;
  items: Array<Scalars["String"]["output"]>;
  liveFilters?: Maybe<Scalars["Boolean"]["output"]>;
  slug: Scalars["String"]["output"];
  spaceId?: Maybe<BasicSpace>;
  updatedAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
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

export type GroupItemsInput = {
  slug: Scalars["String"]["input"];
};

export enum GroupType {
  Space = "SPACE",
  User = "USER",
}

export type GuestFacilitator = {
  __typename?: "GuestFacilitator";
  email: Scalars["String"]["output"];
  invitedBy?: Maybe<Member>;
  message: Scalars["String"]["output"];
};

export type ICommonMessage = {
  _id?: Maybe<Scalars["String"]["output"]>;
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  images?: Maybe<Array<Maybe<ImageWithHash>>>;
  senderId?: Maybe<Scalars["String"]["output"]>;
  senderProfile?: Maybe<UserProfile>;
  space?: Maybe<Scalars["String"]["output"]>;
};

export type ImageInfo = {
  __typename?: "ImageInfo";
  _id?: Maybe<Scalars["String"]["output"]>;
  chatId?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  image?: Maybe<ImageWithHash>;
  messageId?: Maybe<Scalars["String"]["output"]>;
  room?: Maybe<Scalars["String"]["output"]>;
  roomInfo?: Maybe<BasicRoom>;
  senderInfo?: Maybe<UserProfile>;
  spaceInfo?: Maybe<BasicSpace>;
};

export type ImageInput = {
  _id?: InputMaybe<Scalars["String"]["input"]>;
  imageHash?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  url?: InputMaybe<Scalars["String"]["input"]>;
};

export type ImageWithHash = {
  __typename?: "ImageWithHash";
  _id?: Maybe<Scalars["String"]["output"]>;
  fileName?: Maybe<Scalars["String"]["output"]>;
  hash?: Maybe<Scalars["String"]["output"]>;
  url?: Maybe<Scalars["String"]["output"]>;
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
  Expired = "EXPIRED",
  Pending = "PENDING",
  Rejected = "REJECTED",
}

export type InviteToSpaceUser = {
  __typename?: "InviteToSpaceUser";
  hasAccepted?: Maybe<Scalars["Boolean"]["output"]>;
  user: Member;
};

export enum InviteType {
  Room = "ROOM",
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

export type LastMessage = {
  __typename?: "LastMessage";
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  images?: Maybe<Array<Maybe<ImageWithHash>>>;
  receiverId?: Maybe<Scalars["String"]["output"]>;
  senderId?: Maybe<Scalars["String"]["output"]>;
};

export type LinkData = {
  link: Scalars["String"]["input"];
  linkType: LinkTypeEnum;
};

export enum LinkTypeEnum {
  Blog = "BLOG",
  Link = "LINK",
}

export type Media = {
  __typename?: "Media";
  _id: Scalars["ID"]["output"];
  access?: Maybe<SpaceAccessEnum>;
  author?: Maybe<Scalars["ID"]["output"]>;
  chatId?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  customThumbnail?: Maybe<Scalars["String"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  downloadUrl?: Maybe<Scalars["String"]["output"]>;
  groupIds?: Maybe<Array<Group>>;
  hash?: Maybe<Scalars["String"]["output"]>;
  image?: Maybe<Scalars["String"]["output"]>;
  imageHash?: Maybe<Scalars["String"]["output"]>;
  link?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<Scalars["String"]["output"]>;
  mediaType: MediaTypeEnum;
  messageId?: Maybe<Scalars["String"]["output"]>;
  modifiedAt?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
  platform?: Maybe<Platform>;
  pricing?: Maybe<PricingType>;
  roomId?: Maybe<Scalars["String"]["output"]>;
  size?: Maybe<Scalars["String"]["output"]>;
  slug?: Maybe<Scalars["String"]["output"]>;
  spaceId?: Maybe<Scalars["String"]["output"]>;
  tags?: Maybe<Array<Scalars["String"]["output"]>>;
  thumbnail?: Maybe<Scalars["String"]["output"]>;
  title?: Maybe<Scalars["String"]["output"]>;
  type?: Maybe<Scalars["String"]["output"]>;
  url?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["ID"]["output"]>;
};

export type MediaDataType = {
  __typename?: "MediaDataType";
  access?: Maybe<SpaceAccessEnum>;
  author?: Maybe<Member>;
  customThumbnail?: Maybe<Scalars["String"]["output"]>;
  /**  1 */
  description?: Maybe<Scalars["String"]["output"]>;
  downloadUrl?: Maybe<Scalars["String"]["output"]>;
  groupIds?: Maybe<Array<Group>>;
  hash?: Maybe<Scalars["String"]["output"]>;
  image?: Maybe<Scalars["String"]["output"]>;
  link?: Maybe<Scalars["String"]["output"]>;
  linkType?: Maybe<LinkTypeEnum>;
  location?: Maybe<Scalars["String"]["output"]>;
  mediaType: MediaTypeEnum;
  name?: Maybe<Scalars["String"]["output"]>;
  platform?: Maybe<Platform>;
  pricing?: Maybe<PricingType>;
  size?: Maybe<Scalars["String"]["output"]>;
  slug?: Maybe<Scalars["String"]["output"]>;
  tags?: Maybe<Array<Scalars["String"]["output"]>>;
  thumbnail?: Maybe<Scalars["String"]["output"]>;
  /**  2 */
  title?: Maybe<Scalars["String"]["output"]>;
  /**  2 */
  type?: Maybe<Scalars["String"]["output"]>;
  /**  1 */
  url?: Maybe<Scalars["String"]["output"]>;
};

export type MediaFileInput = {
  _id: Scalars["String"]["input"];
  chatId?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["String"]["input"]>;
  /**  1 */
  description?: InputMaybe<Scalars["String"]["input"]>;
  hash?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  imageHash?: InputMaybe<Scalars["String"]["input"]>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  linkType?: InputMaybe<LinkTypeEnum>;
  mediaType: MediaTypeEnum;
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  platform?: InputMaybe<PlatformInput>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
  /**  2 */
  title?: InputMaybe<Scalars["String"]["input"]>;
  /**  2 */
  type?: InputMaybe<Scalars["String"]["input"]>;
  /**  1 */
  url?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type MediaPricingInput = {
  cost: Scalars["Float"]["input"];
  currency: Scalars["String"]["input"];
  discount: Scalars["Float"]["input"];
};

export type MediaType = {
  __typename?: "MediaType";
  _id: Scalars["String"]["output"];
  chatId?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  media: MediaDataType;
  messageId?: Maybe<Scalars["String"]["output"]>;
  modifiedAt?: Maybe<Scalars["String"]["output"]>;
  roomInfo?: Maybe<BasicRoom>;
  senderInfo?: Maybe<UserProfile>;
  spaceInfo?: Maybe<BasicSpace>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export enum MediaTypeEnum {
  All = "ALL",
  Blog = "BLOG",
  File = "FILE",
  Image = "IMAGE",
  Link = "LINK",
}

export type MediaTypesWithNextToken = {
  __typename?: "MediaTypesWithNextToken";
  mediaData: Array<MediaType>;
  nextToken?: Maybe<Scalars["String"]["output"]>;
  total?: Maybe<Scalars["Float"]["output"]>;
};

export type MediaWithPagination = {
  __typename?: "MediaWithPagination";
  mediaData: Array<Media>;
  total: Scalars["Float"]["output"];
};

export type Meetup = {
  __typename?: "Meetup";
  _id: Scalars["ID"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  createdBy?: Maybe<Member>;
  description: Scalars["String"]["output"];
  meetupDate?: Maybe<Scalars["AWSDateTime"]["output"]>;
  meetupDateString: Scalars["String"]["output"];
  meetupDuration: Scalars["Float"]["output"];
  meetupName: Scalars["String"]["output"];
  meetupTime: Scalars["String"]["output"];
  recording: Recording;
  slug: Scalars["String"]["output"];
  updatedAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
};

export type MeetupData = {
  __typename?: "MeetupData";
  pastMeetups: Array<Meetup>;
  upcomingMeetups: Array<Meetup>;
};

export type MeetupSolutions = {
  __typename?: "MeetupSolutions";
  broadCast: Scalars["Boolean"]["output"];
  meet: Scalars["Boolean"]["output"];
  meetings: Scalars["Boolean"]["output"];
  webinars: Scalars["Boolean"]["output"];
};

export type MeetupSolutionsInput = {
  broadCast: Scalars["Boolean"]["input"];
  meet: Scalars["Boolean"]["input"];
  meetings: Scalars["Boolean"]["input"];
  webinars: Scalars["Boolean"]["input"];
};

/**
 *   type UserMessageConnection {
 *    spaceInfo: BasicSpace
 *    items: [UserMessage]
 *    nextToken: String
 *  }
 *  type MessageConnectionSpace {
 *    spaceInfo: BasicSpace
 *    items: [SpaceMessage]
 *    nextToken: String
 *  }
 *  type MessageConnectionRoom {
 *    spaceInfo: BasicSpace
 *    room: Room
 *    items: [RoomMessage]
 *    nextToken: String
 *  }
 *  Space
 */
export type Member = {
  __typename?: "Member";
  _id: Scalars["ID"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  displayName?: Maybe<Scalars["String"]["output"]>;
  email: Scalars["String"]["output"];
  firstName?: Maybe<Scalars["String"]["output"]>;
  image?: Maybe<Scalars["String"]["output"]>;
  lastAccess?: Maybe<Scalars["AWSDateTime"]["output"]>;
  lastName?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<Scalars["String"]["output"]>;
  phoneNumber?: Maybe<Scalars["String"]["output"]>;
  postCount?: Maybe<Scalars["Float"]["output"]>;
  role?: Maybe<RoleType>;
  tenantId?: Maybe<Tenant>;
  timeZone?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  userType?: Maybe<Scalars["String"]["output"]>;
};

export type MemberFacilitator = {
  __typename?: "MemberFacilitator";
  email?: Maybe<Scalars["String"]["output"]>;
  invitedBy?: Maybe<Member>;
  message?: Maybe<Scalars["String"]["output"]>;
  postCount?: Maybe<Scalars["Float"]["output"]>;
  roleType: RoleType;
  timeZone?: Maybe<Scalars["String"]["output"]>;
  userId: Member;
};

export type MentionListFilter = {
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  spaceId?: InputMaybe<Scalars["String"]["input"]>;
};

export type MentionedMessages = {
  __typename?: "MentionedMessages";
  _id?: Maybe<Scalars["String"]["output"]>;
  content?: Maybe<Scalars["String"]["output"]>;
  roomInfo?: Maybe<BasicRoom>;
  senderInfo?: Maybe<UserProfile>;
  space?: Maybe<Scalars["String"]["output"]>;
  spaceInfo?: Maybe<BasicSpace>;
  targetUserId?: Maybe<Scalars["String"]["output"]>;
};

export type MentionedMessagesList = {
  __typename?: "MentionedMessagesList";
  items: Array<MentionedMessages>;
  nextToken?: Maybe<Scalars["String"]["output"]>;
  spaceInfo?: Maybe<BasicSpace>;
  tenantId?: Maybe<Scalars["String"]["output"]>;
};

export type MentionsQueryInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type Message = ICommonMessage & {
  __typename?: "Message";
  _id?: Maybe<Scalars["String"]["output"]>;
  blogIds?: Maybe<Array<Scalars["String"]["output"]>>;
  blogs?: Maybe<Array<SpaceBlog>>;
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  emojis?: Maybe<Array<Emoji>>;
  /**  siblingMessage must be removed */
  files?: Maybe<Array<FileType>>;
  hasReply?: Maybe<Scalars["Boolean"]["output"]>;
  images?: Maybe<Array<ImageWithHash>>;
  isPinned?: Maybe<Scalars["Boolean"]["output"]>;
  link?: Maybe<UrlMetaData>;
  mentions?: Maybe<Array<Scalars["String"]["output"]>>;
  modifiedAt?: Maybe<Scalars["String"]["output"]>;
  parentId?: Maybe<Scalars["String"]["output"]>;
  pinnedBy?: Maybe<Array<Scalars["String"]["output"]>>;
  /**  must be removed */
  receiverId?: Maybe<Scalars["String"]["output"]>;
  /**  sender profile must be removed */
  receiverInfo?: Maybe<UserProfile>;
  /**  receiverProfile must be removed */
  receiverProfile?: Maybe<UserProfile>;
  replies?: Maybe<Array<Message>>;
  replySiblingId?: Maybe<Scalars["String"]["output"]>;
  replySiblingParentId?: Maybe<Message>;
  /**  must be removed */
  room?: Maybe<Scalars["String"]["output"]>;
  roomInfo?: Maybe<BasicRoom>;
  seenBy?: Maybe<Array<Scalars["String"]["output"]>>;
  senderId?: Maybe<Scalars["String"]["output"]>;
  senderInfo?: Maybe<UserProfile>;
  /**  must be removed */
  senderProfile?: Maybe<UserProfile>;
  siblingMessage?: Maybe<Message>;
  space?: Maybe<Scalars["String"]["output"]>;
  /**  must be removed */
  spaceInfo?: Maybe<BasicSpace>;
  tenantId?: Maybe<Scalars["String"]["output"]>;
  totalReplies?: Maybe<Scalars["Int"]["output"]>;
};

export type MessageConnection = {
  __typename?: "MessageConnection";
  isFirstPage?: Maybe<Scalars["Boolean"]["output"]>;
  items: Array<Message>;
  nextToken?: Maybe<Scalars["String"]["output"]>;
  prevToken?: Maybe<Scalars["String"]["output"]>;
  roomInfo?: Maybe<BasicRoom>;
  spaceInfo?: Maybe<BasicSpace>;
};

export type MessageInput = {
  blogId?: InputMaybe<Scalars["String"]["input"]>;
  content: Scalars["String"]["input"];
  files?: InputMaybe<Array<FileInput>>;
  images?: InputMaybe<Array<InputMaybe<ImageInput>>>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  /**  Should be removed */
  linkData?: InputMaybe<LinkData>;
  mentions?: InputMaybe<Array<Scalars["String"]["input"]>>;
  parentId?: InputMaybe<Scalars["String"]["input"]>;
  plainContent?: InputMaybe<Scalars["String"]["input"]>;
  receiverId?: InputMaybe<Scalars["ID"]["input"]>;
  replySiblingId?: InputMaybe<Scalars["String"]["input"]>;
  /**  should be removed */
  replySiblingParentId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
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

export type Mutation = {
  __typename?: "Mutation";
  /**
   *   TEST
   *  updateUserInfoOnCognito: String!
   */
  DONT_USE_THIS: Scalars["String"]["output"];
  acceptInviteSystemRole: Scalars["String"]["output"];
  acceptRoomInvite: Scalars["String"]["output"];
  acceptSpaceInvite: Scalars["String"]["output"];
  acceptTenantInvite: Scalars["String"]["output"];
  /**   Emoji */
  addEmojis: Scalars["String"]["output"];
  addEmojisCopy: Scalars["String"]["output"];
  addEmojisX: Scalars["String"]["output"];
  addNewBlogToSpaceArchive: Scalars["String"]["output"];
  addNewMemberToASpace: Scalars["String"]["output"];
  addNewMemberToASpaceRoom: Scalars["String"]["output"];
  addOrRemoveContentsToASpaceArchive: Scalars["String"]["output"];
  addOrRemoveItemsOnGroups: Array<NewGroupItemsCount>;
  /**   Space Invite */
  createInvite: Scalars["String"]["output"];
  /**   dynamo lambda resolver */
  createMessage?: Maybe<Message>;
  /**   Message Copy */
  createMessageCopy?: Maybe<Message>;
  createMessageMention?: Maybe<MentionedMessages>;
  /**
   *   START: private mutations
   *  notification resolver
   */
  createMessageNotification?: Maybe<Notification>;
  /**   Group */
  createNewGroup: Group;
  /**   Media Data */
  createNewMediaData: MediaTypesWithNextToken;
  /**   Meetup */
  createNewMeetup: Scalars["String"]["output"];
  /**   Space */
  createNewSpace: Space;
  /**   SpaceArchive */
  createNewSpaceArchive: SimpleSpaceArchive;
  /**   SpaceBlog */
  createNewSpaceBlog: SpaceBlog;
  /**   SpaceRoom */
  createNewSpaceRoom: SpaceRoomPopulated;
  /**   Tenant User */
  createNewTenant: Tenant;
  createNewTenantUser: Scalars["String"]["output"];
  /**   Create User */
  createNewUser: Scalars["String"]["output"];
  /**   User Chat */
  createNewUserChat: UserChat;
  /**   User Reference */
  createNewUserReference: Scalars["String"]["output"];
  createParticipantUserMessage?: Maybe<ChatParticipant>;
  createUserMessage?: Maybe<Message>;
  deleteAGroup: Scalars["String"]["output"];
  deleteAMessage: Scalars["String"]["output"];
  deleteAMessageCopy: Scalars["String"]["output"];
  deleteMessagesBySpaceId?: Maybe<Scalars["Boolean"]["output"]>;
  deleteSpaceArchive: Scalars["String"]["output"];
  deleteSpaceBlog: Scalars["String"]["output"];
  deleteSpaceEvent: Scalars["String"]["output"];
  deleteSpaceRoom: Scalars["String"]["output"];
  editAMediaData: MediaType;
  editAMeetup: Meetup;
  editAMessage: Message;
  editAMessageCopy: Message;
  editASpace: Space;
  editASpaceBlog: SpaceBlog;
  editASpaceEvent: SimpleSpaceEvent;
  editASpaceRoom: SpaceRoomPopulated;
  editATenant: Tenant;
  editSpaceArchive: SimpleSpaceArchive;
  editSpaceArchiveNameOrIcon: SimpleSpaceArchive;
  joinASpace: Scalars["String"]["output"];
  removeASpace: Scalars["String"]["output"];
  removeAUser: Scalars["String"]["output"];
  removeMemberFromASpace: Scalars["String"]["output"];
  removeMemberFromASpaceRoom: Scalars["String"]["output"];
  removeUserFromTenant: Scalars["String"]["output"];
  togglePinMessage?: Maybe<Scalars["Boolean"]["output"]>;
  togglePinMessageCopy: Scalars["Boolean"]["output"];
  toggleUserOnlineStatus?: Maybe<UserOnlineStatus>;
  updateAGroup: Group;
  updateLastSpaceAccess: Scalars["String"]["output"];
  updateSystemRole: Scalars["String"]["output"];
  updateUser: Scalars["String"]["output"];
  /**
   *   END: private mutations
   *  mongodb lambda resolver
   *  update user available status
   */
  updateUserStatus?: Maybe<UserOnlineStatus>;
  withdrawInvite: Scalars["String"]["output"];
  withdrawRoomInvite: Scalars["String"]["output"];
  withdrawSpaceInvite: Scalars["String"]["output"];
  withdrawTenantInvite: Scalars["String"]["output"];
};

export type MutationAcceptInviteSystemRoleArgs = {
  token: Scalars["String"]["input"];
};

export type MutationAcceptRoomInviteArgs = {
  token: Scalars["String"]["input"];
};

export type MutationAcceptSpaceInviteArgs = {
  token: Scalars["String"]["input"];
};

export type MutationAcceptTenantInviteArgs = {
  token: Scalars["String"]["input"];
};

export type MutationAddEmojisArgs = {
  input: AddEmojiInput;
};

export type MutationAddEmojisCopyArgs = {
  input: AddEmojiInput;
};

export type MutationAddEmojisXArgs = {
  input: AddEmojiInput;
};

export type MutationAddNewBlogToSpaceArchiveArgs = {
  input: AddNewBlogToSpaceArchiveInput;
};

export type MutationAddNewMemberToASpaceArgs = {
  input: AddNewMemberToASpaceInput;
};

export type MutationAddNewMemberToASpaceRoomArgs = {
  input: AddNewMemberToASpaceRoomInput;
};

export type MutationAddOrRemoveContentsToASpaceArchiveArgs = {
  input: AddOrRemoveBlogsToASpaceArchiveInput;
};

export type MutationAddOrRemoveItemsOnGroupsArgs = {
  input: AddOrRemoveItemsOnAGroupInput;
};

export type MutationCreateInviteArgs = {
  input: InviteInputData;
};

export type MutationCreateMessageArgs = {
  input?: InputMaybe<MessageInput>;
};

export type MutationCreateMessageCopyArgs = {
  input?: InputMaybe<MessageInput>;
};

export type MutationCreateMessageMentionArgs = {
  _id?: InputMaybe<Scalars["String"]["input"]>;
  content?: InputMaybe<Scalars["String"]["input"]>;
  roomInfo?: InputMaybe<BasicRoomInput>;
  senderInfo?: InputMaybe<UserProfileInput>;
  spaceInfo?: InputMaybe<BasicSpaceInput>;
  targetUserId?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationCreateMessageNotificationArgs = {
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
  type: NotificationType;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type MutationCreateNewGroupArgs = {
  input: GroupInput;
};

export type MutationCreateNewMediaDataArgs = {
  input: NewMediaDataInput;
};

export type MutationCreateNewMeetupArgs = {
  input: CreateNewMeetupInput;
};

export type MutationCreateNewSpaceArgs = {
  input: CreateNewSpace;
};

export type MutationCreateNewSpaceArchiveArgs = {
  input: CreateNewSpaceArchive;
};

export type MutationCreateNewSpaceBlogArgs = {
  input: CreateNewSpaceBlog;
};

export type MutationCreateNewSpaceRoomArgs = {
  input: CreateNewSpaceRoom;
};

export type MutationCreateNewTenantArgs = {
  input: CreateNewTenantInput;
};

export type MutationCreateNewTenantUserArgs = {
  input: CreateNewTenantUserInput;
};

export type MutationCreateNewUserArgs = {
  input: CreateUserInput;
};

export type MutationCreateNewUserChatArgs = {
  input: CreateUserChatInput;
};

export type MutationCreateNewUserReferenceArgs = {
  input: CreateUserReferenceInput;
};

export type MutationCreateParticipantUserMessageArgs = {
  message?: InputMaybe<ParticipantMessageInput>;
  spaceInfo?: InputMaybe<BasicSpaceInput>;
  targetUserId?: InputMaybe<Scalars["String"]["input"]>;
  userId?: InputMaybe<Scalars["String"]["input"]>;
  userProfile?: InputMaybe<UserProfileInput>;
};

export type MutationCreateUserMessageArgs = {
  input?: InputMaybe<UserMessageInput>;
};

export type MutationDeleteAGroupArgs = {
  input: GroupItemsInput;
};

export type MutationDeleteAMessageArgs = {
  input: PinMessageInput;
};

export type MutationDeleteAMessageCopyArgs = {
  messageId: Scalars["String"]["input"];
};

export type MutationDeleteMessagesBySpaceIdArgs = {
  spaceId: Scalars["String"]["input"];
};

export type MutationDeleteSpaceArchiveArgs = {
  input: DeleteSpaceArchiveInput;
};

export type MutationDeleteSpaceBlogArgs = {
  input: GetASpaceBlogById;
};

export type MutationDeleteSpaceEventArgs = {
  spaceEventId: Scalars["ID"]["input"];
};

export type MutationDeleteSpaceRoomArgs = {
  input: GetSpaceRoomByIdInput;
};

export type MutationEditAMediaDataArgs = {
  input: EditMediaFileInput;
};

export type MutationEditAMeetupArgs = {
  input: EditMeetup;
};

export type MutationEditAMessageArgs = {
  input: EditMessageInput;
};

export type MutationEditAMessageCopyArgs = {
  input: EditMessageInput;
};

export type MutationEditASpaceArgs = {
  input: EditSpace;
};

export type MutationEditASpaceBlogArgs = {
  input: EditSpaceBlog;
};

export type MutationEditASpaceEventArgs = {
  input: EditSpaceEvent;
};

export type MutationEditASpaceRoomArgs = {
  input: EditSpaceRoom;
};

export type MutationEditATenantArgs = {
  input: EditTenant;
};

export type MutationEditSpaceArchiveArgs = {
  input: EditSpaceArchive;
};

export type MutationEditSpaceArchiveNameOrIconArgs = {
  input: EditSpaceArchiveNameOrIconInput;
};

export type MutationJoinASpaceArgs = {
  spaceId: Scalars["String"]["input"];
};

export type MutationRemoveASpaceArgs = {
  spaceId: Scalars["String"]["input"];
};

export type MutationRemoveAUserArgs = {
  userId: Scalars["String"]["input"];
};

export type MutationRemoveMemberFromASpaceArgs = {
  spaceId: Scalars["String"]["input"];
};

export type MutationRemoveMemberFromASpaceRoomArgs = {
  input: RemoveMemberFromASpaceRoomInput;
};

export type MutationRemoveUserFromTenantArgs = {
  userId: Scalars["String"]["input"];
};

export type MutationTogglePinMessageArgs = {
  input?: InputMaybe<PinMessageInput>;
};

export type MutationTogglePinMessageCopyArgs = {
  messageId: Scalars["String"]["input"];
};

export type MutationToggleUserOnlineStatusArgs = {
  online: Scalars["Boolean"]["input"];
  tenantId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type MutationUpdateAGroupArgs = {
  input: EditGroup;
};

export type MutationUpdateLastSpaceAccessArgs = {
  spaceId: Scalars["String"]["input"];
};

export type MutationUpdateSystemRoleArgs = {
  input: InviteInput;
};

export type MutationUpdateUserArgs = {
  input: EditUser;
};

export type MutationUpdateUserStatusArgs = {
  input: UserStatusInput;
};

export type MutationWithdrawInviteArgs = {
  input: WithdrawInviteInput;
};

export type MutationWithdrawRoomInviteArgs = {
  token: Scalars["String"]["input"];
};

export type MutationWithdrawSpaceInviteArgs = {
  token: Scalars["String"]["input"];
};

export type MutationWithdrawTenantInviteArgs = {
  token: Scalars["String"]["input"];
};

export type NewGroupItemsCount = {
  __typename?: "NewGroupItemsCount";
  _id: Scalars["ID"]["output"];
  groupName?: Maybe<Scalars["String"]["output"]>;
  itemCount?: Maybe<Scalars["Float"]["output"]>;
  items: Array<Scalars["ID"]["output"]>;
  slug?: Maybe<Scalars["String"]["output"]>;
};

export type NewMediaDataInput = {
  archiveId: Scalars["String"]["input"];
  files?: InputMaybe<Array<FileInput>>;
  images?: InputMaybe<Array<ImageInput>>;
  links?: InputMaybe<Array<UrlMetaDataInput>>;
};

export type Notification = {
  __typename?: "Notification";
  apps: Scalars["Int"]["output"];
  blogs: Scalars["Int"]["output"];
  contents: Scalars["Int"]["output"];
  meetups: Scalars["Int"]["output"];
  mentions: Scalars["Int"]["output"];
  messages: Scalars["Int"]["output"];
  participants: Scalars["Int"]["output"];
  rooms: Scalars["Int"]["output"];
  saved: Scalars["Int"]["output"];
  space: Scalars["String"]["output"];
  type: NotificationType;
  userId: Scalars["String"]["output"];
};

export type NotificationInput = {
  space: Scalars["String"]["input"];
};

export enum NotificationType {
  DirectMessage = "DIRECT_MESSAGE",
  Mention = "MENTION",
  Room = "ROOM",
}

export type ParticipantMessageInput = {
  _id?: InputMaybe<Scalars["String"]["input"]>;
  content?: InputMaybe<Scalars["String"]["input"]>;
  createdAt?: InputMaybe<Scalars["String"]["input"]>;
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  senderId?: InputMaybe<Scalars["String"]["input"]>;
  senderProfile?: InputMaybe<UserProfileInput>;
  space?: InputMaybe<Scalars["String"]["input"]>;
};

export type ParticipantsSettingsInput = {
  chatHistory: Scalars["Boolean"]["input"];
  directMessage: Scalars["Boolean"]["input"];
  location: Scalars["Boolean"]["input"];
  meetCall: Scalars["Boolean"]["input"];
  profileView: Scalars["Boolean"]["input"];
};

export type ParticipantsSettingsType = {
  __typename?: "ParticipantsSettingsType";
  chatHistory: Scalars["Boolean"]["output"];
  directMessage: Scalars["Boolean"]["output"];
  location: Scalars["Boolean"]["output"];
  meetCall: Scalars["Boolean"]["output"];
  profileView: Scalars["Boolean"]["output"];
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

export type PinMessageList = {
  __typename?: "PinMessageList";
  items: Array<PinMessages>;
  nextToken?: Maybe<Scalars["String"]["output"]>;
  spaceInfo?: Maybe<BasicSpace>;
  tenantId?: Maybe<Scalars["String"]["output"]>;
};

export type PinMessages = {
  __typename?: "PinMessages";
  _id?: Maybe<Scalars["String"]["output"]>;
  content?: Maybe<Scalars["String"]["output"]>;
  roomInfo?: Maybe<BasicRoom>;
  senderInfo?: Maybe<UserProfile>;
  spaceInfo?: Maybe<BasicSpace>;
};

export type PinQueryInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  receiverId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type Platform = {
  __typename?: "Platform";
  favicon?: Maybe<Scalars["String"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type PlatformInput = {
  favicon?: InputMaybe<Scalars["String"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type PopulatedSpaceArchive = {
  __typename?: "PopulatedSpaceArchive";
  _id: Scalars["ID"]["output"];
  archiveName: Scalars["String"]["output"];
  blogsCount: Scalars["Float"]["output"];
  createdBy?: Maybe<Member>;
  description: Scalars["String"]["output"];
  files: Array<Scalars["String"]["output"]>;
  icon?: Maybe<Scalars["String"]["output"]>;
  roomId: SpaceRoom;
  spaceBlogs: Array<Scalars["String"]["output"]>;
  spaceId: Space;
};

export type PricingType = {
  __typename?: "PricingType";
  cost: Scalars["Float"]["output"];
  currency: Scalars["String"]["output"];
  discount: Scalars["String"]["output"];
};

export type Query = {
  __typename?: "Query";
  checkAuthExample: Scalars["String"]["output"];
  checkTenantId: Scalars["Boolean"]["output"];
  checkUserExistence: StatusType;
  filterUser: UserProfileWithPagination;
  getAMediaData: MediaType;
  getAMeetup: Meetup;
  getASingleUserByEmail: UserProfile;
  getASpaceArchiveById: SimpleSpaceArchive;
  getASpaceBlogById: SpaceBlog;
  getASpaceEvent: SpaceEvent;
  /**   Tenant */
  getATenantByTenantId: Tenant;
  getATenantByTenantIdGlobal: TenantGlobal;
  /**   User Chat */
  getAUserChat: UserChat;
  getAllData?: Maybe<Scalars["String"]["output"]>;
  getAllGroupsForASpace: Array<Group>;
  /**   Group */
  getAllGroupsForATenant: Array<Group>;
  /**  Media */
  getAllMediaDataByArchiveId: MediaTypesWithNextToken;
  /**
   *   Meetup
   *  getAMeetup(meetupId: String!): Meetup!
   */
  getAllMeetupsForASpace: MeetupData;
  getAllMembersOfASpace: UsersWithPagination;
  getAllRecentSpaces: SpacesWithPagination;
  /**   SpaceArchive */
  getAllSpaceArchives: Array<SimpleSpaceArchive>;
  /**   SpaceBlog */
  getAllSpaceBlogs: SpaceBlogsWithTotal;
  getAllSpaceEventSuggestions: Array<SimpleSpaceEvent>;
  /**   Space Event */
  getAllSpaceEventsForASpace: Array<SimpleSpaceEvent>;
  /**   SpaceRoom */
  getAllSpaceRooms: Array<SpaceRoomPopulated>;
  getAllSpaces: SpacesWithPagination;
  getAllSpacesForAdmin: SpacesWithPagination;
  /**   Space */
  getAllSpacesGlobal: SpacesWithPagination;
  getBasicSpaceInfoById: BasicSpace;
  getBasicSpaceRoomById: SpaceRoom;
  getMySpaceEvents: Array<SimpleSpaceEvent>;
  getMySpaceRole: SpaceRoleType;
  getMySpaces: Array<Space>;
  getMySpacesCount: Scalars["Float"]["output"];
  getMySpacesName: Array<SimpleSpace>;
  getRoomInviteInfo: SpaceInvitesWithPagination;
  getSpaceById: Space;
  getSpaceInviteInfo: SpaceInvitesWithPagination;
  getSpaceRoomById: SpaceRoomPopulated;
  /**   Space Invite */
  getTenantInviteInfo: TenantInvitesWithPagination;
  /**
   *   viewItemsInAGroup(input: GroupItemsInput!): [Entity!]!
   * Utility
   */
  getTimeWithGMTValue: Scalars["String"]["output"];
  /**   User */
  getUserInfo: Member;
  getUserMentionList: Array<UserProfile>;
  getUsersForSpaceInviteList: Array<UserProfileAndEmail>;
  /**
   *   mongodb lambda resolver
   * OnlineOfflineStatus
   */
  getUsersStatus?: Maybe<UsersActiveStatus>;
  linkPreview: UrlMetaData;
  listChatsUsers: ChatList;
  listChatsUsersCopy: ChatList;
  listMentions: MentionedMessagesList;
  listMentionsCopy: MentionedMessagesList;
  /**   dynamodb lambda resolver */
  listMessagesForAllSpace: MessageConnection;
  listMessagesForRoom: MessageConnection;
  listMessagesForSpace: MessageConnection;
  /**  Messages Copy */
  listMessagesForSpaceCopy: MessageConnection;
  listMessagesForUser: MessageConnection;
  listNotification: Notification;
  listPinMessages: PinMessageList;
  listPinMessagesCopy: PinMessageList;
  listReplyMessages: Array<Message>;
  listSearchContext: MessageConnection;
  listSingleUserMessages: MessageConnection;
  listUserFileBundle: MediaTypesWithNextToken;
  listUserFiles: UserFiles;
  listUserImages: UserImages;
  listUserTenantInfo: Array<UserTenant>;
  /**   viewItemsInASpaceGroup(slug: String!): [Space!]! */
  viewItemsInAUserGroup: UserProfileWithPagination;
};

export type QueryCheckAuthExampleArgs = {
  input: CheckAuthExamPleInput;
};

export type QueryCheckTenantIdArgs = {
  tenantId: Scalars["String"]["input"];
};

export type QueryCheckUserExistenceArgs = {
  input: CheckUserExistenceInput;
};

export type QueryFilterUserArgs = {
  input: UserFilterInput;
};

export type QueryGetAMediaDataArgs = {
  mediaId: Scalars["String"]["input"];
};

export type QueryGetAMeetupArgs = {
  meetupId?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryGetASingleUserByEmailArgs = {
  email: Scalars["String"]["input"];
};

export type QueryGetASpaceArchiveByIdArgs = {
  spaceArchiveId: Scalars["ID"]["input"];
};

export type QueryGetASpaceBlogByIdArgs = {
  input: GetASpaceBlogById;
};

export type QueryGetASpaceEventArgs = {
  spaceEventId: Scalars["ID"]["input"];
};

export type QueryGetATenantByTenantIdArgs = {
  tenantId: Scalars["String"]["input"];
};

export type QueryGetATenantByTenantIdGlobalArgs = {
  tenantId: Scalars["String"]["input"];
};

export type QueryGetAUserChatArgs = {
  userChatId: Scalars["String"]["input"];
};

export type QueryGetAllGroupsForASpaceArgs = {
  input: GetAllGroupsForASpaceInput;
};

export type QueryGetAllGroupsForATenantArgs = {
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryGetAllMediaDataByArchiveIdArgs = {
  input: GetAllMediaDataByArchiveId;
};

export type QueryGetAllMeetupsForASpaceArgs = {
  input: GetAllMeetupsForASpaceInput;
};

export type QueryGetAllMembersOfASpaceArgs = {
  input: GetAllMembersOfASpaceInput;
};

export type QueryGetAllRecentSpacesArgs = {
  input: GetSpaceInput;
};

export type QueryGetAllSpaceArchivesArgs = {
  input: GetAllSpaceBlogInput;
};

export type QueryGetAllSpaceBlogsArgs = {
  input: GetAllSpaceBlogInput;
};

export type QueryGetAllSpaceEventsForASpaceArgs = {
  spaceId: Scalars["ID"]["input"];
};

export type QueryGetAllSpaceRoomsArgs = {
  input: GetAllSpaceRoomInput;
};

export type QueryGetAllSpacesArgs = {
  input: GetSpaceInput;
};

export type QueryGetAllSpacesForAdminArgs = {
  input: GetSpaceInput;
};

export type QueryGetAllSpacesGlobalArgs = {
  input: GetSpaceInput;
};

export type QueryGetBasicSpaceInfoByIdArgs = {
  spaceId: Scalars["ID"]["input"];
};

export type QueryGetBasicSpaceRoomByIdArgs = {
  spaceRoomId: Scalars["ID"]["input"];
};

export type QueryGetMySpaceRoleArgs = {
  spaceId: Scalars["String"]["input"];
};

export type QueryGetRoomInviteInfoArgs = {
  input: GetSpaceInviteInput;
};

export type QueryGetSpaceByIdArgs = {
  spaceId: Scalars["String"]["input"];
};

export type QueryGetSpaceInviteInfoArgs = {
  input: GetSpaceInviteInput;
};

export type QueryGetSpaceRoomByIdArgs = {
  input: GetSpaceRoomByIdInput;
};

export type QueryGetTenantInviteInfoArgs = {
  input: GetTenantInviteInfoInput;
};

export type QueryGetTimeWithGmtValueArgs = {
  gmt: Scalars["Float"]["input"];
};

export type QueryGetUserInfoArgs = {
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryGetUserMentionListArgs = {
  input: MentionListFilter;
};

export type QueryGetUsersForSpaceInviteListArgs = {
  input: UsersForSpaceInviteListInput;
};

export type QueryGetUsersStatusArgs = {
  input: MongoQueryInput;
};

export type QueryLinkPreviewArgs = {
  link?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryListChatsUsersArgs = {
  input: ChatUsersQueryInput;
};

export type QueryListChatsUsersCopyArgs = {
  input: ChatUsersQueryInput;
};

export type QueryListMentionsArgs = {
  input: MentionsQueryInput;
};

export type QueryListMentionsCopyArgs = {
  input: MentionsQueryInput;
};

export type QueryListMessagesForAllSpaceArgs = {
  input: QueryInput;
};

export type QueryListMessagesForRoomArgs = {
  input: RoomMessageInput;
};

export type QueryListMessagesForSpaceArgs = {
  input: SpaceMessageInput;
};

export type QueryListMessagesForSpaceCopyArgs = {
  input: SpaceMessageInput;
};

export type QueryListMessagesForUserArgs = {
  input: UserQueryMessageInput;
};

export type QueryListNotificationArgs = {
  input: NotificationInput;
};

export type QueryListPinMessagesArgs = {
  input: PinQueryInput;
};

export type QueryListPinMessagesCopyArgs = {
  input: PinQueryInput;
};

export type QueryListReplyMessagesArgs = {
  input: ReplyMessageInput;
};

export type QueryListSearchContextArgs = {
  input: SearchContextInput;
};

export type QueryListSingleUserMessagesArgs = {
  input: SingleUserMessagesInput;
};

export type QueryListUserFileBundleArgs = {
  input: UserFileBundleInput;
};

export type QueryListUserFilesArgs = {
  input: UserFilesInput;
};

export type QueryListUserImagesArgs = {
  input: UserImagesInput;
};

export type QueryListUserTenantInfoArgs = {
  email: Scalars["String"]["input"];
};

export type QueryViewItemsInAUserGroupArgs = {
  input: ViewGroupItemsInput;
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
  Weekly = "WEEKLY",
  Yearly = "YEARLY",
}

export type RemoveMemberFromASpaceRoomInput = {
  spaceId: Scalars["String"]["input"];
  spaceRoomId: Scalars["String"]["input"];
  userId: Scalars["String"]["input"];
};

export type ReplyMessageInput = {
  files?: InputMaybe<Array<FileInput>>;
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  parentId: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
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

export type SimpleEventTicket = {
  __typename?: "SimpleEventTicket";
  _id: Scalars["String"]["output"];
  meetups?: Maybe<Array<Scalars["String"]["output"]>>;
  name: Scalars["String"]["output"];
  price?: Maybe<Scalars["Float"]["output"]>;
  quantity?: Maybe<Scalars["Float"]["output"]>;
  rooms?: Maybe<Array<Scalars["ID"]["output"]>>;
};

export type SimpleSpace = {
  __typename?: "SimpleSpace";
  _id: Scalars["ID"]["output"];
  name: Scalars["String"]["output"];
  slug: Scalars["String"]["output"];
  spaceType: Scalars["String"]["output"];
};

export type SimpleSpaceArchive = {
  __typename?: "SimpleSpaceArchive";
  _id: Scalars["ID"]["output"];
  archiveName: Scalars["String"]["output"];
  blogsCount: Scalars["Float"]["output"];
  createdBy?: Maybe<Scalars["ID"]["output"]>;
  description: Scalars["String"]["output"];
  files?: Maybe<Array<Scalars["String"]["output"]>>;
  icon?: Maybe<Scalars["String"]["output"]>;
  isPrivate?: Maybe<Scalars["Boolean"]["output"]>;
  roomId?: Maybe<Scalars["ID"]["output"]>;
  spaceBlogs?: Maybe<Array<Scalars["ID"]["output"]>>;
  spaceId: Scalars["ID"]["output"];
};

export type SimpleSpaceEvent = {
  __typename?: "SimpleSpaceEvent";
  _id: Scalars["ID"]["output"];
  createdAtDateType?: Maybe<Scalars["AWSDateTime"]["output"]>;
  createdAtStringType?: Maybe<Scalars["String"]["output"]>;
  createdBy?: Maybe<Scalars["ID"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  duration?: Maybe<Scalars["Float"]["output"]>;
  name: Scalars["String"]["output"];
  spaceId?: Maybe<Scalars["ID"]["output"]>;
  tickets?: Maybe<Array<SimpleEventTicket>>;
};

export type SimpleSpaceRoom = {
  __typename?: "SimpleSpaceRoom";
  _id: Scalars["ID"]["output"];
  createdAt: Scalars["AWSDateTime"]["output"];
  createdBy?: Maybe<Scalars["ID"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  name: Scalars["String"]["output"];
  spaceId: Scalars["ID"]["output"];
  updatedAt: Scalars["AWSDateTime"]["output"];
};

export type SingleUserMessagesInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type Space = {
  __typename?: "Space";
  _id: Scalars["ID"]["output"];
  accessTo?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["AWSDateTime"]["output"];
  createdAtDateType?: Maybe<Scalars["AWSDateTime"]["output"]>;
  createdAtStringType?: Maybe<Scalars["String"]["output"]>;
  createdBy?: Maybe<Member>;
  description?: Maybe<Scalars["String"]["output"]>;
  discoveryImage?: Maybe<Scalars["String"]["output"]>;
  duration?: Maybe<Scalars["Float"]["output"]>;
  enablingAddingMembers?: Maybe<Scalars["Boolean"]["output"]>;
  groupIds?: Maybe<Array<Group>>;
  isEnabledJoin?: Maybe<Scalars["Boolean"]["output"]>;
  isPrivate?: Maybe<Scalars["Boolean"]["output"]>;
  isPublishedToDiscovery?: Maybe<Scalars["Boolean"]["output"]>;
  meetupSolutions?: Maybe<MeetupSolutions>;
  members: Array<MemberFacilitator>;
  mySpaceRole?: Maybe<SpaceRoleType>;
  name: Scalars["String"]["output"];
  participantCount?: Maybe<Scalars["Float"]["output"]>;
  participantsSettings: ParticipantsSettingsType;
  requestAccess?: Maybe<Scalars["Boolean"]["output"]>;
  slug: Scalars["String"]["output"];
  spaceAccess?: Maybe<SpaceAccessEnum>;
  spaceImage?: Maybe<ImageWithHash>;
  spaceType: SpaceType;
  streamSettings: StreamSettingsType;
  tenant?: Maybe<Tenant>;
  tickets?: Maybe<Array<EventTicketType>>;
  userIds?: Maybe<Array<UserInviteData>>;
  visitationCount?: Maybe<Scalars["Float"]["output"]>;
};

export enum SpaceAccessEnum {
  Private = "PRIVATE",
  Public = "PUBLIC",
  Secret = "SECRET",
}

export type SpaceBlog = {
  __typename?: "SpaceBlog";
  _id: Scalars["ID"]["output"];
  author: Member;
  body?: Maybe<Scalars["String"]["output"]>;
  category?: Maybe<Scalars["String"]["output"]>;
  coverImage?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["AWSDateTime"]["output"];
  description?: Maybe<Scalars["String"]["output"]>;
  images?: Maybe<Array<Scalars["String"]["output"]>>;
  isPublished?: Maybe<Scalars["Boolean"]["output"]>;
  keywords?: Maybe<Array<Scalars["String"]["output"]>>;
  mediaLength?: Maybe<Scalars["Float"]["output"]>;
  mediaUrl?: Maybe<Scalars["String"]["output"]>;
  slug: Scalars["String"]["output"];
  spaceId: Space;
  title: Scalars["String"]["output"];
  type?: Maybe<Scalars["String"]["output"]>;
  updatedAt: Scalars["AWSDateTime"]["output"];
};

export type SpaceBlogsWithTotal = {
  __typename?: "SpaceBlogsWithTotal";
  blogs: Array<SpaceBlog>;
  total: Scalars["Float"]["output"];
};

export type SpaceEvent = {
  __typename?: "SpaceEvent";
  _id: Scalars["ID"]["output"];
  createdAtDateType?: Maybe<Scalars["AWSDateTime"]["output"]>;
  createdAtStringType?: Maybe<Scalars["String"]["output"]>;
  createdBy?: Maybe<Scalars["ID"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  duration?: Maybe<Scalars["Float"]["output"]>;
  name: Scalars["String"]["output"];
  spaceId?: Maybe<Scalars["ID"]["output"]>;
  tickets?: Maybe<Array<EventTicketType>>;
};

export type SpaceInvite = {
  __typename?: "SpaceInvite";
  _id: Scalars["String"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  createdBy?: Maybe<UserProfile>;
  joinDate?: Maybe<Scalars["AWSDateTime"]["output"]>;
  message?: Maybe<Scalars["String"]["output"]>;
  role?: Maybe<Scalars["String"]["output"]>;
  status?: Maybe<Scalars["String"]["output"]>;
  tenantId?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<UserProfile>;
};

export type SpaceInvitesWithPagination = {
  __typename?: "SpaceInvitesWithPagination";
  spaceInvites: Array<SpaceInvite>;
  total: Scalars["Float"]["output"];
};

export type SpaceMessageInput = {
  blogId?: InputMaybe<Scalars["String"]["input"]>;
  filter?: InputMaybe<FileBundleFilter>;
  limit: Scalars["Int"]["input"];
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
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

export type SpaceRoom = {
  __typename?: "SpaceRoom";
  _id: Scalars["ID"]["output"];
  accessTo?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["AWSDateTime"]["output"];
  createdBy?: Maybe<Member>;
  description?: Maybe<Scalars["String"]["output"]>;
  enablingAddingMembers?: Maybe<Scalars["Boolean"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  isPrivate?: Maybe<Scalars["Boolean"]["output"]>;
  meetupSolutions?: Maybe<MeetupSolutions>;
  members?: Maybe<Array<MemberFacilitator>>;
  name: Scalars["String"]["output"];
  participantsSettings?: Maybe<ParticipantsSettingsType>;
  requestAccess?: Maybe<Scalars["Boolean"]["output"]>;
  roomAccess?: Maybe<SpaceAccessEnum>;
  slug: Scalars["String"]["output"];
  spaceId: Scalars["ID"]["output"];
  updatedAt: Scalars["AWSDateTime"]["output"];
};

export type SpaceRoomPopulated = {
  __typename?: "SpaceRoomPopulated";
  _id: Scalars["ID"]["output"];
  accessTo?: Maybe<Scalars["String"]["output"]>;
  createdAt: Scalars["AWSDateTime"]["output"];
  createdBy?: Maybe<Member>;
  description?: Maybe<Scalars["String"]["output"]>;
  discoveryImage?: Maybe<Scalars["String"]["output"]>;
  enablingAddingMembers?: Maybe<Scalars["Boolean"]["output"]>;
  groupIds?: Maybe<Array<Group>>;
  isEnabledJoin?: Maybe<Scalars["Boolean"]["output"]>;
  isPrivate?: Maybe<Scalars["Boolean"]["output"]>;
  isPublishedToDiscovery?: Maybe<Scalars["Boolean"]["output"]>;
  meetupSolutions?: Maybe<MeetupSolutions>;
  members: Array<MemberFacilitator>;
  name: Scalars["String"]["output"];
  participantCount?: Maybe<Scalars["Float"]["output"]>;
  participantsSettings: ParticipantsSettingsType;
  requestAccess?: Maybe<Scalars["Boolean"]["output"]>;
  roomAccess?: Maybe<SpaceAccessEnum>;
  roomImage?: Maybe<ImageWithHash>;
  slug: Scalars["String"]["output"];
  spaceId?: Maybe<BasicSpace>;
  streamSettings: StreamSettingsType;
  tenant?: Maybe<Tenant>;
  userIds?: Maybe<Array<UserInviteData>>;
  visitationCount?: Maybe<Scalars["Float"]["output"]>;
};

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

export type SpacesWithPagination = {
  __typename?: "SpacesWithPagination";
  spaces: Array<Space>;
  total: Scalars["Float"]["output"];
};

export enum StatusType {
  CurrentTenantExist = "CURRENT_TENANT_EXIST",
  DifferentTenantExist = "DIFFERENT_TENANT_EXIST",
  UserNotExist = "USER_NOT_EXIST",
}

export type StreamSettingsInput = {
  createPosts: Scalars["Boolean"]["input"];
  createRooms: Scalars["Boolean"]["input"];
  inviteParticipants: Scalars["Boolean"]["input"];
  libraryCollections: Scalars["Boolean"]["input"];
};

export type StreamSettingsType = {
  __typename?: "StreamSettingsType";
  createPosts: Scalars["Boolean"]["output"];
  createRooms: Scalars["Boolean"]["output"];
  inviteParticipants: Scalars["Boolean"]["output"];
  libraryCollections: Scalars["Boolean"]["output"];
};

export type Subscription = {
  __typename?: "Subscription";
  /**   dynamo lambda resolver */
  onCreateMessageByAllSpace: Message;
  onCreateMessageByRoom: Message;
  onCreateMessageBySpaceId: Message;
  /**   In the onCreateMessageMentioned, the targetUserId parameter refers to the user's own user Id. */
  onCreateMessageMentioned: MentionedMessages;
  onCreateMessageNotification: Notification;
  onCreateUserMessage: Message;
  onUpdateUserStatus: UserOnlineStatus;
  onUserMessageCreatedByParticipant: ChatParticipant;
};

export type SubscriptionOnCreateMessageByRoomArgs = {
  room: Scalars["String"]["input"];
  space: Scalars["String"]["input"];
};

export type SubscriptionOnCreateMessageBySpaceIdArgs = {
  space: Scalars["String"]["input"];
};

export type SubscriptionOnCreateMessageMentionedArgs = {
  space: Scalars["String"]["input"];
  targetUserId: Scalars["String"]["input"];
};

export type SubscriptionOnCreateMessageNotificationArgs = {
  space: Scalars["String"]["input"];
  type: NotificationType;
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type SubscriptionOnCreateUserMessageArgs = {
  receiverId: Scalars["String"]["input"];
  senderId: Scalars["String"]["input"];
  space: Scalars["String"]["input"];
};

export type SubscriptionOnUpdateUserStatusArgs = {
  tenantId?: InputMaybe<Scalars["String"]["input"]>;
};

export type SubscriptionOnUserMessageCreatedByParticipantArgs = {
  space: Scalars["String"]["input"];
  targetUserId: Scalars["String"]["input"];
};

export type Tenant = {
  __typename?: "Tenant";
  _id: Scalars["ID"]["output"];
  appClientId?: Maybe<Scalars["String"]["output"]>;
  banner?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  gqlHostURI?: Maybe<Scalars["String"]["output"]>;
  hubCover?: Maybe<Scalars["String"]["output"]>;
  isActive?: Maybe<Scalars["Boolean"]["output"]>;
  logo?: Maybe<Scalars["String"]["output"]>;
  ownerInfo?: Maybe<Member>;
  primaryColor?: Maybe<Scalars["String"]["output"]>;
  replyToEmail?: Maybe<Scalars["String"]["output"]>;
  secondaryColor?: Maybe<Scalars["String"]["output"]>;
  tenantAddress?: Maybe<Scalars["String"]["output"]>;
  tenantEmail: Scalars["String"]["output"];
  tenantId: Scalars["String"]["output"];
  tenantName?: Maybe<Scalars["String"]["output"]>;
  tenantPackage?: Maybe<Scalars["String"]["output"]>;
  updatedAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  userPoolId?: Maybe<Scalars["String"]["output"]>;
};

export type TenantGlobal = {
  __typename?: "TenantGlobal";
  _id: Scalars["ID"]["output"];
  banner?: Maybe<Scalars["String"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  hubCover?: Maybe<Scalars["String"]["output"]>;
  logo?: Maybe<Scalars["String"]["output"]>;
  primaryColor?: Maybe<Scalars["String"]["output"]>;
  secondaryColor?: Maybe<Scalars["String"]["output"]>;
  tenantId: Scalars["String"]["output"];
  tenantName?: Maybe<Scalars["String"]["output"]>;
};

export type TenantInvite = {
  __typename?: "TenantInvite";
  _id: Scalars["String"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  createdBy?: Maybe<UserProfile>;
  displayName?: Maybe<Scalars["String"]["output"]>;
  email: Scalars["String"]["output"];
  firstName?: Maybe<Scalars["String"]["output"]>;
  joinDate?: Maybe<Scalars["AWSDateTime"]["output"]>;
  lastName?: Maybe<Scalars["String"]["output"]>;
  message?: Maybe<Scalars["String"]["output"]>;
  role?: Maybe<Scalars["String"]["output"]>;
  status?: Maybe<Scalars["String"]["output"]>;
  tenantId?: Maybe<Scalars["String"]["output"]>;
};

export type TenantInvitesWithPagination = {
  __typename?: "TenantInvitesWithPagination";
  tenantInvites: Array<TenantInvite>;
  total: Scalars["Float"]["output"];
};

export enum TenantRoleType {
  Admin = "ADMIN",
  Member = "MEMBER",
  Organizer = "ORGANIZER",
  Owner = "OWNER",
  User = "USER",
}

export type Test = {
  age?: InputMaybe<Scalars["Int"]["input"]>;
  name?: InputMaybe<Scalars["String"]["input"]>;
};

export type UrlMetaData = {
  __typename?: "UrlMetaData";
  _id?: Maybe<Scalars["String"]["output"]>;
  /**  title */
  description?: Maybe<Scalars["String"]["output"]>;
  /**  description */
  image?: Maybe<Scalars["String"]["output"]>;
  link?: Maybe<Scalars["String"]["output"]>;
  /**  images[0] */
  linkType?: Maybe<LinkTypeEnum>;
  /**  slug */
  name?: Maybe<Scalars["String"]["output"]>;
  platform?: Maybe<Platform>;
};

export type UrlMetaDataInput = {
  description?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  link?: InputMaybe<Scalars["String"]["input"]>;
  linkType?: InputMaybe<LinkTypeEnum>;
  name?: InputMaybe<Scalars["String"]["input"]>;
  platform?: InputMaybe<PlatformInput>;
};

export type UserChat = {
  __typename?: "UserChat";
  _id: Scalars["ID"]["output"];
  chatId?: Maybe<Scalars["String"]["output"]>;
  userIds: Array<Member>;
};

export type UserFacilitator = {
  __typename?: "UserFacilitator";
  email?: Maybe<Scalars["String"]["output"]>;
  invitedBy?: Maybe<Member>;
  message: Scalars["String"]["output"];
  userId?: Maybe<Member>;
};

export type UserFileBundle = {
  __typename?: "UserFileBundle";
  files: Array<FileInfo>;
  images: Array<ImageInfo>;
  links: Array<UrlMetaData>;
  nextToken?: Maybe<Scalars["String"]["output"]>;
};

export type UserFileBundleInput = {
  filter?: InputMaybe<FileBundleFilter>;
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  sortBy?: InputMaybe<FileBundleSortEnum>;
  space: Scalars["String"]["input"];
  userId?: InputMaybe<Scalars["String"]["input"]>;
};

export type UserFiles = {
  __typename?: "UserFiles";
  files: Array<FileInfo>;
  /**   images: [ImageInfo!]! */
  nextToken?: Maybe<Scalars["String"]["output"]>;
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

export type UserImages = {
  __typename?: "UserImages";
  images: Array<ImageInfo>;
  nextToken?: Maybe<Scalars["String"]["output"]>;
};

export type UserImagesInput = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  space: Scalars["String"]["input"];
};

export type UserInviteData = {
  __typename?: "UserInviteData";
  email?: Maybe<Scalars["String"]["output"]>;
  message?: Maybe<Scalars["String"]["output"]>;
  role?: Maybe<RoleType>;
  userId?: Maybe<Scalars["ID"]["output"]>;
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

export type UserOnlineStatus = {
  __typename?: "UserOnlineStatus";
  online?: Maybe<Scalars["Boolean"]["output"]>;
  tenantId?: Maybe<Scalars["String"]["output"]>;
  userId?: Maybe<Scalars["String"]["output"]>;
};

export type UserProfile = {
  __typename?: "UserProfile";
  _id: Scalars["ID"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  displayName?: Maybe<Scalars["String"]["output"]>;
  email?: Maybe<Scalars["String"]["output"]>;
  firstName?: Maybe<Scalars["String"]["output"]>;
  image?: Maybe<Scalars["String"]["output"]>;
  lastName?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<Scalars["String"]["output"]>;
  phoneNumber?: Maybe<Scalars["String"]["output"]>;
  role?: Maybe<RoleType>;
  timeZone?: Maybe<Scalars["String"]["output"]>;
};

export type UserProfileAndEmail = {
  __typename?: "UserProfileAndEmail";
  _id: Scalars["ID"]["output"];
  createdAt?: Maybe<Scalars["AWSDateTime"]["output"]>;
  displayName: Scalars["String"]["output"];
  email: Scalars["String"]["output"];
  firstName?: Maybe<Scalars["String"]["output"]>;
  image?: Maybe<Scalars["String"]["output"]>;
  lastName?: Maybe<Scalars["String"]["output"]>;
  location?: Maybe<Scalars["String"]["output"]>;
  phoneNumber?: Maybe<Scalars["String"]["output"]>;
  role?: Maybe<RoleType>;
};

export type UserProfileAndGroupWithPagination = {
  __typename?: "UserProfileAndGroupWithPagination";
  group: Group;
  total: Scalars["Float"]["output"];
  users: Array<UserProfile>;
};

export type UserProfileInput = {
  _id?: InputMaybe<Scalars["ID"]["input"]>;
  displayName?: InputMaybe<Scalars["String"]["input"]>;
  firstName?: InputMaybe<Scalars["String"]["input"]>;
  image?: InputMaybe<Scalars["String"]["input"]>;
  lastName?: InputMaybe<Scalars["String"]["input"]>;
};

export type UserProfileWithPagination = {
  __typename?: "UserProfileWithPagination";
  dynamicFilterClient?: Maybe<Scalars["String"]["output"]>;
  dynamicFilterServer?: Maybe<Scalars["String"]["output"]>;
  total: Scalars["Float"]["output"];
  users: Array<UserProfile>;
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

export type UserReference = {
  __typename?: "UserReference";
  _id: Scalars["ID"]["output"];
  role: RoleType;
  tenantId: Tenant;
  userId: Member;
};

export type UserStatusInput = {
  online: Scalars["Boolean"]["input"];
};

export type UserTenant = {
  __typename?: "UserTenant";
  _id: Scalars["ID"]["output"];
  banner?: Maybe<Scalars["String"]["output"]>;
  description?: Maybe<Scalars["String"]["output"]>;
  lastVisit?: Maybe<Scalars["AWSDateTime"]["output"]>;
  logo?: Maybe<Scalars["String"]["output"]>;
  tenantId: Scalars["String"]["output"];
  tenantName?: Maybe<Scalars["String"]["output"]>;
  tenantPackage?: Maybe<Scalars["String"]["output"]>;
  totalMembers?: Maybe<Scalars["Float"]["output"]>;
  userRole?: Maybe<RoleType>;
};

export type UsersActiveStatus = {
  __typename?: "UsersActiveStatus";
  nextPage?: Maybe<Scalars["Int"]["output"]>;
  /**   JSON string containing user data with online availability {"userId":true} */
  users: Scalars["String"]["output"];
};

export type UsersForSpaceInviteListInput = {
  meetupId?: InputMaybe<Scalars["String"]["input"]>;
  roomId?: InputMaybe<Scalars["String"]["input"]>;
  searchTerm?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["String"]["input"];
};

export type UsersWithPagination = {
  __typename?: "UsersWithPagination";
  total: Scalars["Float"]["output"];
  users: Array<MemberFacilitator>;
};

export type ViewGroupItemsInput = {
  limit?: InputMaybe<Scalars["Float"]["input"]>;
  page?: InputMaybe<Scalars["Float"]["input"]>;
  slug: Scalars["String"]["input"];
};

export type WithdrawInviteInput = {
  inviteId: Scalars["String"]["input"];
  isRoomInvite?: InputMaybe<Scalars["Boolean"]["input"]>;
  isSpaceInvite: Scalars["Boolean"]["input"];
};

export type InviteInputData = {
  invites?: InputMaybe<Array<InviteInput>>;
  notRegisteredEmails?: InputMaybe<Array<Scalars["String"]["input"]>>;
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
  author: {
    __typename?: "Member";
    displayName?: string | null;
    image?: string | null;
  };
  spaceId: { __typename?: "Space"; slug: string; spaceType: SpaceType };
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
    author: {
      __typename?: "Member";
      displayName?: string | null;
      image?: string | null;
    };
    spaceId: { __typename?: "Space"; slug: string; spaceType: SpaceType };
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
    author: {
      __typename?: "Member";
      displayName?: string | null;
      image?: string | null;
    };
    spaceId: { __typename?: "Space"; slug: string; spaceType: SpaceType };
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
      author: {
        __typename?: "Member";
        displayName?: string | null;
        image?: string | null;
      };
      spaceId: { __typename?: "Space"; slug: string; spaceType: SpaceType };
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
    author: {
      __typename?: "Member";
      displayName?: string | null;
      image?: string | null;
    };
    spaceId: { __typename?: "Space"; slug: string; spaceType: SpaceType };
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
      displayName?: string | null;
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
}>;

export type ContentsQuery = {
  __typename?: "Query";
  listUserFileBundle: {
    __typename?: "MediaTypesWithNextToken";
    nextToken?: string | null;
    mediaData: Array<{
      __typename?: "MediaType";
      _id: string;
      createdAt?: string | null;
      modifiedAt?: string | null;
      media: {
        __typename?: "MediaDataType";
        name?: string | null;
        url?: string | null;
        type?: string | null;
        image?: string | null;
        mediaType: MediaTypeEnum;
        hash?: string | null;
        title?: string | null;
        thumbnail?: string | null;
        downloadUrl?: string | null;
        location?: string | null;
        size?: string | null;
        customThumbnail?: string | null;
      };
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
        __typename?: "UserProfile";
        image?: string | null;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        _id: string;
      } | null;
    }>;
  };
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
    userId: { __typename?: "Member"; _id: string; displayName?: string | null };
  }> | null;
};

export type MessageFragmentFragment = {
  __typename?: "Message";
  _id?: string | null;
  space?: string | null;
  content?: string | null;
  createdAt?: string | null;
  parentId?: string | null;
  isPinned?: boolean | null;
  totalReplies?: number | null;
  senderProfile?: {
    __typename?: "UserProfile";
    _id: string;
    displayName?: string | null;
    image?: string | null;
  } | null;
  images?: Array<{
    __typename?: "ImageWithHash";
    fileName?: string | null;
    hash?: string | null;
    url?: string | null;
  }> | null;
  files?: Array<{
    __typename?: "FileType";
    name?: string | null;
    type: string;
    url: string;
  }> | null;
  link?: {
    __typename?: "UrlMetaData";
    image?: string | null;
    description?: string | null;
    link?: string | null;
    title?: string | null;
    platform?: {
      __typename?: "Platform";
      name?: string | null;
      favicon?: string | null;
    } | null;
  } | null;
  spaceInfo?: {
    __typename?: "BasicSpace";
    slug: string;
    name: string;
    spaceType: string;
  } | null;
  siblingMessage?: {
    __typename?: "Message";
    senderProfile?: {
      __typename?: "UserProfile";
      displayName?: string | null;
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
      };
    }> | null;
  }> | null;
  blogs?: Array<{
    __typename?: "SpaceBlog";
    slug: string;
    title: string;
    images?: Array<string> | null;
    description?: string | null;
    author: {
      __typename?: "Member";
      displayName?: string | null;
      image?: string | null;
    };
  }> | null;
};

export type MessageFragment = {
  __typename?: "Message";
  _id?: string | null;
  space?: string | null;
  content?: string | null;
  createdAt?: string | null;
  parentId?: string | null;
  isPinned?: boolean | null;
  totalReplies?: number | null;
  replies?: Array<{
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    senderProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    images?: Array<{
      __typename?: "ImageWithHash";
      fileName?: string | null;
      hash?: string | null;
      url?: string | null;
    }> | null;
    files?: Array<{
      __typename?: "FileType";
      name?: string | null;
      type: string;
      url: string;
    }> | null;
    link?: {
      __typename?: "UrlMetaData";
      image?: string | null;
      description?: string | null;
      link?: string | null;
      title?: string | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    siblingMessage?: {
      __typename?: "Message";
      senderProfile?: {
        __typename?: "UserProfile";
        displayName?: string | null;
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
        };
      }> | null;
    }> | null;
    blogs?: Array<{
      __typename?: "SpaceBlog";
      slug: string;
      title: string;
      images?: Array<string> | null;
      description?: string | null;
      author: {
        __typename?: "Member";
        displayName?: string | null;
        image?: string | null;
      };
    }> | null;
  }> | null;
  senderProfile?: {
    __typename?: "UserProfile";
    _id: string;
    displayName?: string | null;
    image?: string | null;
  } | null;
  images?: Array<{
    __typename?: "ImageWithHash";
    fileName?: string | null;
    hash?: string | null;
    url?: string | null;
  }> | null;
  files?: Array<{
    __typename?: "FileType";
    name?: string | null;
    type: string;
    url: string;
  }> | null;
  link?: {
    __typename?: "UrlMetaData";
    image?: string | null;
    description?: string | null;
    link?: string | null;
    title?: string | null;
    platform?: {
      __typename?: "Platform";
      name?: string | null;
      favicon?: string | null;
    } | null;
  } | null;
  spaceInfo?: {
    __typename?: "BasicSpace";
    slug: string;
    name: string;
    spaceType: string;
  } | null;
  siblingMessage?: {
    __typename?: "Message";
    senderProfile?: {
      __typename?: "UserProfile";
      displayName?: string | null;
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
      };
    }> | null;
  }> | null;
  blogs?: Array<{
    __typename?: "SpaceBlog";
    slug: string;
    title: string;
    images?: Array<string> | null;
    description?: string | null;
    author: {
      __typename?: "Member";
      displayName?: string | null;
      image?: string | null;
    };
  }> | null;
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
        displayName?: string | null;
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
        displayName?: string | null;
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
        displayName?: string | null;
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

export type MentionFragment = {
  __typename?: "MentionedMessages";
  _id?: string | null;
  content?: string | null;
  space?: string | null;
  targetUserId?: string | null;
  senderInfo?: {
    __typename?: "UserProfile";
    _id: string;
    displayName?: string | null;
    image?: string | null;
  } | null;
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
      senderInfo?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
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
    displayName?: string | null;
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
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
  };
};

export type DirectMessageFragment = {
  __typename?: "Message";
  _id?: string | null;
  content?: string | null;
  createdAt?: string | null;
  isPinned?: boolean | null;
  space?: string | null;
  receiverId?: string | null;
  senderId?: string | null;
  senderProfile?: {
    __typename?: "UserProfile";
    _id: string;
    displayName?: string | null;
    image?: string | null;
  } | null;
  receiverProfile?: {
    __typename?: "UserProfile";
    _id: string;
    displayName?: string | null;
    image?: string | null;
  } | null;
  images?: Array<{
    __typename?: "ImageWithHash";
    hash?: string | null;
    url?: string | null;
  }> | null;
  files?: Array<{
    __typename?: "FileType";
    name?: string | null;
    type: string;
    url: string;
  }> | null;
  link?: {
    __typename?: "UrlMetaData";
    image?: string | null;
    description?: string | null;
    link?: string | null;
    title?: string | null;
    platform?: {
      __typename?: "Platform";
      name?: string | null;
      favicon?: string | null;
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
      };
    }> | null;
  }> | null;
};

export type ParticipantFragment = {
  __typename?: "ChatParticipant";
  space?: string | null;
  targetUserId?: string | null;
  message?: {
    __typename?: "Message";
    content?: string | null;
    createdAt?: string | null;
    receiverId?: string | null;
    senderId?: string | null;
  } | null;
  user?: {
    __typename?: "UserProfile";
    _id: string;
    displayName?: string | null;
    image?: string | null;
  } | null;
};

export type DirectMessagesQueryVariables = Exact<{
  limit: Scalars["Int"]["input"];
  space: Scalars["String"]["input"];
  receiverId: Scalars["ID"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type DirectMessagesQuery = {
  __typename?: "Query";
  listMessagesForUser: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: string | null;
      isPinned?: boolean | null;
      space?: string | null;
      receiverId?: string | null;
      senderId?: string | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      receiverProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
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
          };
        }> | null;
      }> | null;
    }>;
  };
};

export type PostDirectMessageMutationVariables = Exact<{
  input?: InputMaybe<UserMessageInput>;
}>;

export type PostDirectMessageMutation = {
  __typename?: "Mutation";
  createUserMessage?: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: string | null;
    isPinned?: boolean | null;
    space?: string | null;
    receiverId?: string | null;
    senderId?: string | null;
    senderProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    receiverProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    images?: Array<{
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    }> | null;
    files?: Array<{
      __typename?: "FileType";
      name?: string | null;
      type: string;
      url: string;
    }> | null;
    link?: {
      __typename?: "UrlMetaData";
      image?: string | null;
      description?: string | null;
      link?: string | null;
      title?: string | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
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
        };
      }> | null;
    }> | null;
  } | null;
};

export type OnDirectMessageListSubscriptionVariables = Exact<{
  senderId: Scalars["String"]["input"];
  receiverId: Scalars["String"]["input"];
  space: Scalars["String"]["input"];
}>;

export type OnDirectMessageListSubscription = {
  __typename?: "Subscription";
  onCreateUserMessage: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: string | null;
    isPinned?: boolean | null;
    space?: string | null;
    receiverId?: string | null;
    senderId?: string | null;
    senderProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    receiverProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    images?: Array<{
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    }> | null;
    files?: Array<{
      __typename?: "FileType";
      name?: string | null;
      type: string;
      url: string;
    }> | null;
    link?: {
      __typename?: "UrlMetaData";
      image?: string | null;
      description?: string | null;
      link?: string | null;
      title?: string | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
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
        };
      }> | null;
    }> | null;
  };
};

export type ConversationsQueryVariables = Exact<{
  space: Scalars["String"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type ConversationsQuery = {
  __typename?: "Query";
  listChatsUsers: {
    __typename?: "ChatList";
    nextToken?: string | null;
    participants: Array<{
      __typename?: "ChatParticipant";
      space?: string | null;
      targetUserId?: string | null;
      message?: {
        __typename?: "Message";
        content?: string | null;
        createdAt?: string | null;
        receiverId?: string | null;
        senderId?: string | null;
      } | null;
      user?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
    }>;
  };
};

export type OnDirectMessageSubscriptionVariables = Exact<{
  space: Scalars["String"]["input"];
  targetUserId: Scalars["String"]["input"];
}>;

export type OnDirectMessageSubscription = {
  __typename?: "Subscription";
  onUserMessageCreatedByParticipant: {
    __typename?: "ChatParticipant";
    space?: string | null;
    targetUserId?: string | null;
    message?: {
      __typename?: "Message";
      content?: string | null;
      createdAt?: string | null;
      receiverId?: string | null;
      senderId?: string | null;
    } | null;
    user?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
  };
};

export type SearchMessageQueryVariables = Exact<{
  input: SearchContextInput;
}>;

export type SearchMessageQuery = {
  __typename?: "Query";
  listSearchContext: {
    __typename?: "MessageConnection";
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: string | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        firstName?: string | null;
        lastName?: string | null;
        displayName?: string | null;
        image?: string | null;
      } | null;
    }>;
  };
};

export type NotificationFragment = {
  __typename?: "Notification";
  space: string;
  userId: string;
  type: NotificationType;
  meetups: number;
  rooms: number;
  participants: number;
  saved: number;
  mentions: number;
  messages: number;
  apps: number;
  contents: number;
  blogs: number;
};

export type NotificationsQueryVariables = Exact<{
  input: NotificationInput;
}>;

export type NotificationsQuery = {
  __typename?: "Query";
  listNotification: {
    __typename?: "Notification";
    space: string;
    userId: string;
    type: NotificationType;
    meetups: number;
    rooms: number;
    participants: number;
    saved: number;
    mentions: number;
    messages: number;
    apps: number;
    contents: number;
    blogs: number;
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
    space: string;
    userId: string;
    type: NotificationType;
    meetups: number;
    rooms: number;
    participants: number;
    saved: number;
    mentions: number;
    messages: number;
    apps: number;
    contents: number;
    blogs: number;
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
  order?: InputMaybe<MessageOrderType>;
  space: Scalars["String"]["input"];
  room?: InputMaybe<Scalars["String"]["input"]>;
  user?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type UserMessagesQuery = {
  __typename?: "Query";
  userSpecificPosts: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    prevToken?: string | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      replies?: Array<{
        __typename?: "Message";
        _id?: string | null;
        space?: string | null;
        content?: string | null;
        createdAt?: string | null;
        parentId?: string | null;
        isPinned?: boolean | null;
        totalReplies?: number | null;
        senderProfile?: {
          __typename?: "UserProfile";
          _id: string;
          displayName?: string | null;
          image?: string | null;
        } | null;
        images?: Array<{
          __typename?: "ImageWithHash";
          fileName?: string | null;
          hash?: string | null;
          url?: string | null;
        }> | null;
        files?: Array<{
          __typename?: "FileType";
          name?: string | null;
          type: string;
          url: string;
        }> | null;
        link?: {
          __typename?: "UrlMetaData";
          image?: string | null;
          description?: string | null;
          link?: string | null;
          title?: string | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
        spaceInfo?: {
          __typename?: "BasicSpace";
          slug: string;
          name: string;
          spaceType: string;
        } | null;
        siblingMessage?: {
          __typename?: "Message";
          senderProfile?: {
            __typename?: "UserProfile";
            displayName?: string | null;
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
            };
          }> | null;
        }> | null;
        blogs?: Array<{
          __typename?: "SpaceBlog";
          slug: string;
          title: string;
          images?: Array<string> | null;
          description?: string | null;
          author: {
            __typename?: "Member";
            displayName?: string | null;
            image?: string | null;
          };
        }> | null;
      }> | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        fileName?: string | null;
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      siblingMessage?: {
        __typename?: "Message";
        senderProfile?: {
          __typename?: "UserProfile";
          displayName?: string | null;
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
          };
        }> | null;
      }> | null;
      blogs?: Array<{
        __typename?: "SpaceBlog";
        slug: string;
        title: string;
        images?: Array<string> | null;
        description?: string | null;
        author: {
          __typename?: "Member";
          displayName?: string | null;
          image?: string | null;
        };
      }> | null;
    }>;
  };
};

export type RoomFragment = {
  __typename?: "SpaceRoomPopulated";
  _id: string;
  slug: string;
  name: string;
  description?: string | null;
  spaceId?: {
    __typename?: "BasicSpace";
    slug: string;
    spaceType: string;
  } | null;
};

export type RoomDetailsFragment = {
  __typename?: "SpaceRoomPopulated";
  _id: string;
  slug: string;
  name: string;
  description?: string | null;
  isPrivate?: boolean | null;
  discoveryImage?: string | null;
  roomImage?: {
    __typename?: "ImageWithHash";
    hash?: string | null;
    url?: string | null;
  } | null;
  spaceId?: {
    __typename?: "BasicSpace";
    slug: string;
    spaceType: string;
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
    slug: string;
    name: string;
    description?: string | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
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
    slug: string;
    name: string;
    description?: string | null;
    isPrivate?: boolean | null;
    discoveryImage?: string | null;
    roomImage?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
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
    slug: string;
    name: string;
    description?: string | null;
    isPrivate?: boolean | null;
    discoveryImage?: string | null;
    roomImage?: {
      __typename?: "ImageWithHash";
      hash?: string | null;
      url?: string | null;
    } | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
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
    slug: string;
    name: string;
    description?: string | null;
    spaceId?: {
      __typename?: "BasicSpace";
      slug: string;
      spaceType: string;
    } | null;
  };
};

export type ListMessagesForRoomQueryVariables = Exact<{
  input: RoomMessageInput;
}>;

export type ListMessagesForRoomQuery = {
  __typename?: "Query";
  listMessagesForRoom: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    roomInfo?: { __typename?: "BasicRoom"; name: string } | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      replies?: Array<{
        __typename?: "Message";
        _id?: string | null;
        space?: string | null;
        content?: string | null;
        createdAt?: string | null;
        parentId?: string | null;
        isPinned?: boolean | null;
        totalReplies?: number | null;
        senderProfile?: {
          __typename?: "UserProfile";
          _id: string;
          displayName?: string | null;
          image?: string | null;
        } | null;
        images?: Array<{
          __typename?: "ImageWithHash";
          fileName?: string | null;
          hash?: string | null;
          url?: string | null;
        }> | null;
        files?: Array<{
          __typename?: "FileType";
          name?: string | null;
          type: string;
          url: string;
        }> | null;
        link?: {
          __typename?: "UrlMetaData";
          image?: string | null;
          description?: string | null;
          link?: string | null;
          title?: string | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
        spaceInfo?: {
          __typename?: "BasicSpace";
          slug: string;
          name: string;
          spaceType: string;
        } | null;
        siblingMessage?: {
          __typename?: "Message";
          senderProfile?: {
            __typename?: "UserProfile";
            displayName?: string | null;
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
            };
          }> | null;
        }> | null;
        blogs?: Array<{
          __typename?: "SpaceBlog";
          slug: string;
          title: string;
          images?: Array<string> | null;
          description?: string | null;
          author: {
            __typename?: "Member";
            displayName?: string | null;
            image?: string | null;
          };
        }> | null;
      }> | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        fileName?: string | null;
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      siblingMessage?: {
        __typename?: "Message";
        senderProfile?: {
          __typename?: "UserProfile";
          displayName?: string | null;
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
          };
        }> | null;
      }> | null;
      blogs?: Array<{
        __typename?: "SpaceBlog";
        slug: string;
        title: string;
        images?: Array<string> | null;
        description?: string | null;
        author: {
          __typename?: "Member";
          displayName?: string | null;
          image?: string | null;
        };
      }> | null;
    }>;
  };
};

export type SaveMessageMutationVariables = Exact<{
  input?: InputMaybe<PinMessageInput>;
}>;

export type SaveMessageMutation = {
  __typename?: "Mutation";
  togglePinMessage?: boolean | null;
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
        displayName?: string | null;
        image?: string | null;
      } | null;
    }>;
  };
};

export type ShelfFragment = {
  __typename?: "SimpleSpaceArchive";
  _id: string;
  archiveName: string;
  description: string;
  files?: Array<string> | null;
};

export type CreateArchiveMutationVariables = Exact<{
  data: CreateNewSpaceArchive;
}>;

export type CreateArchiveMutation = {
  __typename?: "Mutation";
  createNewSpaceArchive: {
    __typename?: "SimpleSpaceArchive";
    _id: string;
    archiveName: string;
    description: string;
    files?: Array<string> | null;
  };
};

export type EditShelfMutationVariables = Exact<{
  input: EditSpaceArchive;
}>;

export type EditShelfMutation = {
  __typename?: "Mutation";
  editSpaceArchive: {
    __typename?: "SimpleSpaceArchive";
    _id: string;
    archiveName: string;
    description: string;
    files?: Array<string> | null;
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
  spaceId: Scalars["String"]["input"];
  roomId?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type GetArchivesQuery = {
  __typename?: "Query";
  getAllSpaceArchives: Array<{
    __typename?: "SimpleSpaceArchive";
    _id: string;
    archiveName: string;
    description: string;
    files?: Array<string> | null;
  }>;
};

export type GetArchiveQueryVariables = Exact<{
  archiveId: Scalars["ID"]["input"];
}>;

export type GetArchiveQuery = {
  __typename?: "Query";
  getASpaceArchiveById: {
    __typename?: "SimpleSpaceArchive";
    _id: string;
    archiveName: string;
    description: string;
    files?: Array<string> | null;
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
}>;

export type ShelfContentQuery = {
  __typename?: "Query";
  getAllMediaDataByArchiveId: {
    __typename?: "MediaTypesWithNextToken";
    nextToken?: string | null;
    mediaData: Array<{
      __typename?: "MediaType";
      _id: string;
      createdAt?: string | null;
      modifiedAt?: string | null;
      media: {
        __typename?: "MediaDataType";
        name?: string | null;
        url?: string | null;
        type?: string | null;
        image?: string | null;
        mediaType: MediaTypeEnum;
        hash?: string | null;
        thumbnail?: string | null;
        downloadUrl?: string | null;
        location?: string | null;
        size?: string | null;
        customThumbnail?: string | null;
        title?: string | null;
      };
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
        __typename?: "UserProfile";
        image?: string | null;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        _id: string;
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
    __typename?: "MediaTypesWithNextToken";
    mediaData: Array<{
      __typename?: "MediaType";
      _id: string;
      createdAt?: string | null;
      modifiedAt?: string | null;
      media: {
        __typename?: "MediaDataType";
        name?: string | null;
        url?: string | null;
        type?: string | null;
        image?: string | null;
        mediaType: MediaTypeEnum;
        hash?: string | null;
        thumbnail?: string | null;
        downloadUrl?: string | null;
        location?: string | null;
        size?: string | null;
        customThumbnail?: string | null;
        title?: string | null;
      };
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
        __typename?: "UserProfile";
        image?: string | null;
        displayName?: string | null;
        firstName?: string | null;
        lastName?: string | null;
        _id: string;
      } | null;
    }>;
  };
};

export type LinkPreviewQueryVariables = Exact<{
  link?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type LinkPreviewQuery = {
  __typename?: "Query";
  linkPreview: {
    __typename?: "UrlMetaData";
    _id?: string | null;
    link?: string | null;
    description?: string | null;
    image?: string | null;
    title?: string | null;
    platform?: {
      __typename?: "Platform";
      name?: string | null;
      favicon?: string | null;
    } | null;
  };
};

export type GetAMediaDataQueryVariables = Exact<{
  mediaId: Scalars["String"]["input"];
}>;

export type GetAMediaDataQuery = {
  __typename?: "Query";
  getAMediaData: {
    __typename?: "MediaType";
    _id: string;
    createdAt?: string | null;
    modifiedAt?: string | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      image?: string | null;
    } | null;
    media: {
      __typename?: "MediaDataType";
      access?: SpaceAccessEnum | null;
      description?: string | null;
      name?: string | null;
      url?: string | null;
      type?: string | null;
      image?: string | null;
      mediaType: MediaTypeEnum;
      hash?: string | null;
      thumbnail?: string | null;
      location?: string | null;
      size?: string | null;
      customThumbnail?: string | null;
      tags?: Array<string> | null;
      title?: string | null;
      groupIds?: Array<{
        __typename?: "Group";
        _id: string;
        groupName: string;
        slug: string;
      }> | null;
      pricing?: {
        __typename?: "PricingType";
        cost: number;
        currency: string;
        discount: string;
      } | null;
    };
  };
};

export type EditAMediaDataMutationVariables = Exact<{
  input: EditMediaFileInput;
}>;

export type EditAMediaDataMutation = {
  __typename?: "Mutation";
  editAMediaData: {
    __typename?: "MediaType";
    _id: string;
    createdAt?: string | null;
    modifiedAt?: string | null;
    senderInfo?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      image?: string | null;
    } | null;
    media: {
      __typename?: "MediaDataType";
      access?: SpaceAccessEnum | null;
      description?: string | null;
      name?: string | null;
      url?: string | null;
      type?: string | null;
      image?: string | null;
      mediaType: MediaTypeEnum;
      hash?: string | null;
      thumbnail?: string | null;
      location?: string | null;
      size?: string | null;
      customThumbnail?: string | null;
      tags?: Array<string> | null;
      title?: string | null;
      groupIds?: Array<{
        __typename?: "Group";
        _id: string;
        groupName: string;
        slug: string;
      }> | null;
      pricing?: {
        __typename?: "PricingType";
        cost: number;
        currency: string;
        discount: string;
      } | null;
    };
  };
};

export type SpaceFragment = {
  __typename?: "Space";
  _id: string;
  name: string;
  slug: string;
  isEnabledJoin?: boolean | null;
  isPublishedToDiscovery?: boolean | null;
  spaceType: SpaceType;
  spaceAccess?: SpaceAccessEnum | null;
  banner?: string | null;
  image?: {
    __typename?: "ImageWithHash";
    hash?: string | null;
    url?: string | null;
  } | null;
};

export type SpaceQueryVariables = Exact<{
  spaceId: Scalars["String"]["input"];
}>;

export type SpaceQuery = {
  __typename?: "Query";
  getSpaceById: {
    __typename?: "Space";
    description?: string | null;
    _id: string;
    name: string;
    slug: string;
    isEnabledJoin?: boolean | null;
    isPublishedToDiscovery?: boolean | null;
    spaceType: SpaceType;
    spaceAccess?: SpaceAccessEnum | null;
    banner?: string | null;
    meetupSolutions?: {
      __typename?: "MeetupSolutions";
      broadCast: boolean;
      meet: boolean;
      meetings: boolean;
      webinars: boolean;
    } | null;
    participantsSettings: {
      __typename?: "ParticipantsSettingsType";
      chatHistory: boolean;
      directMessage: boolean;
      location: boolean;
      meetCall: boolean;
      profileView: boolean;
    };
    streamSettings: {
      __typename?: "StreamSettingsType";
      createPosts: boolean;
      createRooms: boolean;
      inviteParticipants: boolean;
      libraryCollections: boolean;
    };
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
      isEnabledJoin?: boolean | null;
      isPublishedToDiscovery?: boolean | null;
      spaceType: SpaceType;
      spaceAccess?: SpaceAccessEnum | null;
      banner?: string | null;
      members: Array<{
        __typename?: "MemberFacilitator";
        email?: string | null;
      }>;
      image?: {
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
      } | null;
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
      isEnabledJoin?: boolean | null;
      isPublishedToDiscovery?: boolean | null;
      spaceType: SpaceType;
      spaceAccess?: SpaceAccessEnum | null;
      banner?: string | null;
      members: Array<{
        __typename?: "MemberFacilitator";
        email?: string | null;
      }>;
      image?: {
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
      } | null;
    }>;
  };
};

export type GetAllRecentSpacesQueryVariables = Exact<{
  input: GetSpaceInput;
}>;

export type GetAllRecentSpacesQuery = {
  __typename?: "Query";
  getAllRecentSpaces: {
    __typename?: "SpacesWithPagination";
    total: number;
    spaces: Array<{
      __typename?: "Space";
      _id: string;
      name: string;
      slug: string;
      isEnabledJoin?: boolean | null;
      isPublishedToDiscovery?: boolean | null;
      spaceType: SpaceType;
      spaceAccess?: SpaceAccessEnum | null;
      banner?: string | null;
      members: Array<{
        __typename?: "MemberFacilitator";
        email?: string | null;
      }>;
      image?: {
        __typename?: "ImageWithHash";
        hash?: string | null;
        url?: string | null;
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
    isEnabledJoin?: boolean | null;
    isPublishedToDiscovery?: boolean | null;
    spaceType: SpaceType;
    spaceAccess?: SpaceAccessEnum | null;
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
    isEnabledJoin?: boolean | null;
    isPublishedToDiscovery?: boolean | null;
    spaceType: SpaceType;
    spaceAccess?: SpaceAccessEnum | null;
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
    isEnabledJoin?: boolean | null;
    isPublishedToDiscovery?: boolean | null;
    spaceType: SpaceType;
    spaceAccess?: SpaceAccessEnum | null;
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

export type TenantQueryVariables = Exact<{
  tenantId: Scalars["String"]["input"];
}>;

export type TenantQuery = {
  __typename?: "Query";
  getATenantByTenantIdGlobal: {
    __typename?: "TenantGlobal";
    _id: string;
    tenantId: string;
    tenantName?: string | null;
    logo?: string | null;
    banner?: string | null;
    primaryColor?: string | null;
    secondaryColor?: string | null;
    hubCover?: string | null;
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
      displayName?: string | null;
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

export type SpaceMessageQueryVariables = Exact<{
  space: Scalars["String"]["input"];
  user?: InputMaybe<Scalars["String"]["input"]>;
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  prevToken?: InputMaybe<Scalars["String"]["input"]>;
  order?: InputMaybe<MessageOrderType>;
  messageId?: InputMaybe<Scalars["String"]["input"]>;
  room?: InputMaybe<Scalars["String"]["input"]>;
  receiver?: InputMaybe<Scalars["String"]["input"]>;
}>;

export type SpaceMessageQuery = {
  __typename?: "Query";
  listMessagesForSpace: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    prevToken?: string | null;
    isFirstPage?: boolean | null;
    items: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      replies?: Array<{
        __typename?: "Message";
        _id?: string | null;
        space?: string | null;
        content?: string | null;
        createdAt?: string | null;
        parentId?: string | null;
        isPinned?: boolean | null;
        totalReplies?: number | null;
        senderProfile?: {
          __typename?: "UserProfile";
          _id: string;
          displayName?: string | null;
          image?: string | null;
        } | null;
        images?: Array<{
          __typename?: "ImageWithHash";
          fileName?: string | null;
          hash?: string | null;
          url?: string | null;
        }> | null;
        files?: Array<{
          __typename?: "FileType";
          name?: string | null;
          type: string;
          url: string;
        }> | null;
        link?: {
          __typename?: "UrlMetaData";
          image?: string | null;
          description?: string | null;
          link?: string | null;
          title?: string | null;
          platform?: {
            __typename?: "Platform";
            name?: string | null;
            favicon?: string | null;
          } | null;
        } | null;
        spaceInfo?: {
          __typename?: "BasicSpace";
          slug: string;
          name: string;
          spaceType: string;
        } | null;
        siblingMessage?: {
          __typename?: "Message";
          senderProfile?: {
            __typename?: "UserProfile";
            displayName?: string | null;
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
            };
          }> | null;
        }> | null;
        blogs?: Array<{
          __typename?: "SpaceBlog";
          slug: string;
          title: string;
          images?: Array<string> | null;
          description?: string | null;
          author: {
            __typename?: "Member";
            displayName?: string | null;
            image?: string | null;
          };
        }> | null;
      }> | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        fileName?: string | null;
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      siblingMessage?: {
        __typename?: "Message";
        senderProfile?: {
          __typename?: "UserProfile";
          displayName?: string | null;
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
          };
        }> | null;
      }> | null;
      blogs?: Array<{
        __typename?: "SpaceBlog";
        slug: string;
        title: string;
        images?: Array<string> | null;
        description?: string | null;
        author: {
          __typename?: "Member";
          displayName?: string | null;
          image?: string | null;
        };
      }> | null;
    }>;
  };
};

export type RepliesQueryVariables = Exact<{
  input: ReplyMessageInput;
}>;

export type RepliesQuery = {
  __typename?: "Query";
  listReplyMessages: Array<{
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        fileName?: string | null;
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      siblingMessage?: {
        __typename?: "Message";
        senderProfile?: {
          __typename?: "UserProfile";
          displayName?: string | null;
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
          };
        }> | null;
      }> | null;
      blogs?: Array<{
        __typename?: "SpaceBlog";
        slug: string;
        title: string;
        images?: Array<string> | null;
        description?: string | null;
        author: {
          __typename?: "Member";
          displayName?: string | null;
          image?: string | null;
        };
      }> | null;
    }> | null;
    senderProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    images?: Array<{
      __typename?: "ImageWithHash";
      fileName?: string | null;
      hash?: string | null;
      url?: string | null;
    }> | null;
    files?: Array<{
      __typename?: "FileType";
      name?: string | null;
      type: string;
      url: string;
    }> | null;
    link?: {
      __typename?: "UrlMetaData";
      image?: string | null;
      description?: string | null;
      link?: string | null;
      title?: string | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    siblingMessage?: {
      __typename?: "Message";
      senderProfile?: {
        __typename?: "UserProfile";
        displayName?: string | null;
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
        };
      }> | null;
    }> | null;
    blogs?: Array<{
      __typename?: "SpaceBlog";
      slug: string;
      title: string;
      images?: Array<string> | null;
      description?: string | null;
      author: {
        __typename?: "Member";
        displayName?: string | null;
        image?: string | null;
      };
    }> | null;
  }>;
};

export type OnSpaceMessageSubscriptionVariables = Exact<{
  space: Scalars["String"]["input"];
}>;

export type OnSpaceMessageSubscription = {
  __typename?: "Subscription";
  onCreateMessageBySpaceId: {
    __typename?: "Message";
    _id?: string | null;
    space?: string | null;
    content?: string | null;
    createdAt?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        fileName?: string | null;
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      siblingMessage?: {
        __typename?: "Message";
        senderProfile?: {
          __typename?: "UserProfile";
          displayName?: string | null;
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
          };
        }> | null;
      }> | null;
      blogs?: Array<{
        __typename?: "SpaceBlog";
        slug: string;
        title: string;
        images?: Array<string> | null;
        description?: string | null;
        author: {
          __typename?: "Member";
          displayName?: string | null;
          image?: string | null;
        };
      }> | null;
    }> | null;
    senderProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    images?: Array<{
      __typename?: "ImageWithHash";
      fileName?: string | null;
      hash?: string | null;
      url?: string | null;
    }> | null;
    files?: Array<{
      __typename?: "FileType";
      name?: string | null;
      type: string;
      url: string;
    }> | null;
    link?: {
      __typename?: "UrlMetaData";
      image?: string | null;
      description?: string | null;
      link?: string | null;
      title?: string | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    siblingMessage?: {
      __typename?: "Message";
      senderProfile?: {
        __typename?: "UserProfile";
        displayName?: string | null;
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
        };
      }> | null;
    }> | null;
    blogs?: Array<{
      __typename?: "SpaceBlog";
      slug: string;
      title: string;
      images?: Array<string> | null;
      description?: string | null;
      author: {
        __typename?: "Member";
        displayName?: string | null;
        image?: string | null;
      };
    }> | null;
  };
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
    createdAt?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        fileName?: string | null;
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      siblingMessage?: {
        __typename?: "Message";
        senderProfile?: {
          __typename?: "UserProfile";
          displayName?: string | null;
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
          };
        }> | null;
      }> | null;
      blogs?: Array<{
        __typename?: "SpaceBlog";
        slug: string;
        title: string;
        images?: Array<string> | null;
        description?: string | null;
        author: {
          __typename?: "Member";
          displayName?: string | null;
          image?: string | null;
        };
      }> | null;
    }> | null;
    senderProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    images?: Array<{
      __typename?: "ImageWithHash";
      fileName?: string | null;
      hash?: string | null;
      url?: string | null;
    }> | null;
    files?: Array<{
      __typename?: "FileType";
      name?: string | null;
      type: string;
      url: string;
    }> | null;
    link?: {
      __typename?: "UrlMetaData";
      image?: string | null;
      description?: string | null;
      link?: string | null;
      title?: string | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    siblingMessage?: {
      __typename?: "Message";
      senderProfile?: {
        __typename?: "UserProfile";
        displayName?: string | null;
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
        };
      }> | null;
    }> | null;
    blogs?: Array<{
      __typename?: "SpaceBlog";
      slug: string;
      title: string;
      images?: Array<string> | null;
      description?: string | null;
      author: {
        __typename?: "Member";
        displayName?: string | null;
        image?: string | null;
      };
    }> | null;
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
    createdAt?: string | null;
    parentId?: string | null;
    isPinned?: boolean | null;
    totalReplies?: number | null;
    replies?: Array<{
      __typename?: "Message";
      _id?: string | null;
      space?: string | null;
      content?: string | null;
      createdAt?: string | null;
      parentId?: string | null;
      isPinned?: boolean | null;
      totalReplies?: number | null;
      senderProfile?: {
        __typename?: "UserProfile";
        _id: string;
        displayName?: string | null;
        image?: string | null;
      } | null;
      images?: Array<{
        __typename?: "ImageWithHash";
        fileName?: string | null;
        hash?: string | null;
        url?: string | null;
      }> | null;
      files?: Array<{
        __typename?: "FileType";
        name?: string | null;
        type: string;
        url: string;
      }> | null;
      link?: {
        __typename?: "UrlMetaData";
        image?: string | null;
        description?: string | null;
        link?: string | null;
        title?: string | null;
        platform?: {
          __typename?: "Platform";
          name?: string | null;
          favicon?: string | null;
        } | null;
      } | null;
      spaceInfo?: {
        __typename?: "BasicSpace";
        slug: string;
        name: string;
        spaceType: string;
      } | null;
      siblingMessage?: {
        __typename?: "Message";
        senderProfile?: {
          __typename?: "UserProfile";
          displayName?: string | null;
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
          };
        }> | null;
      }> | null;
      blogs?: Array<{
        __typename?: "SpaceBlog";
        slug: string;
        title: string;
        images?: Array<string> | null;
        description?: string | null;
        author: {
          __typename?: "Member";
          displayName?: string | null;
          image?: string | null;
        };
      }> | null;
    }> | null;
    senderProfile?: {
      __typename?: "UserProfile";
      _id: string;
      displayName?: string | null;
      image?: string | null;
    } | null;
    images?: Array<{
      __typename?: "ImageWithHash";
      fileName?: string | null;
      hash?: string | null;
      url?: string | null;
    }> | null;
    files?: Array<{
      __typename?: "FileType";
      name?: string | null;
      type: string;
      url: string;
    }> | null;
    link?: {
      __typename?: "UrlMetaData";
      image?: string | null;
      description?: string | null;
      link?: string | null;
      title?: string | null;
      platform?: {
        __typename?: "Platform";
        name?: string | null;
        favicon?: string | null;
      } | null;
    } | null;
    spaceInfo?: {
      __typename?: "BasicSpace";
      slug: string;
      name: string;
      spaceType: string;
    } | null;
    siblingMessage?: {
      __typename?: "Message";
      senderProfile?: {
        __typename?: "UserProfile";
        displayName?: string | null;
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
        };
      }> | null;
    }> | null;
    blogs?: Array<{
      __typename?: "SpaceBlog";
      slug: string;
      title: string;
      images?: Array<string> | null;
      description?: string | null;
      author: {
        __typename?: "Member";
        displayName?: string | null;
        image?: string | null;
      };
    }> | null;
  };
};

export type DeletePostMutationVariables = Exact<{
  input: PinMessageInput;
}>;

export type DeletePostMutation = {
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
  input: InviteInputData;
}>;

export type CreateInviteMutation = {
  __typename?: "Mutation";
  createInvite: string;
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
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
} as unknown as DocumentNode<MessageFragment, unknown>;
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
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MentionFragment, unknown>;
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
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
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
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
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
} as unknown as DocumentNode<DirectMessageFragment, unknown>;
export const ParticipantFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Participant" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatParticipant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "message" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "receiverId" } },
                { kind: "Field", name: { kind: "Name", value: "senderId" } },
              ],
            },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "user" },
            name: { kind: "Name", value: "userProfile" },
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
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ParticipantFragment, unknown>;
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
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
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
        ],
      },
    },
  ],
} as unknown as DocumentNode<RoomFragment, unknown>;
export const RoomDetailsFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoomDetails" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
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
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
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
} as unknown as DocumentNode<RoomDetailsFragment, unknown>;
export const ShelfFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Shelf" },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<SpaceFragment, unknown>;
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
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "author" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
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
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "media" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "type" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mediaType" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "hash" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "title" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "thumbnail" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "downloadUrl" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "size" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "customThumbnail" },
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
  ],
} as unknown as DocumentNode<ContentsQuery, ContentsQueryVariables>;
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
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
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
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnMentionSubscription,
  OnMentionSubscriptionVariables
>;
export const DirectMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "DirectMessages" },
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
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "receiverId" },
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
            name: { kind: "Name", value: "listMessagesForUser" },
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
                      name: { kind: "Name", value: "receiverId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "receiverId" },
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
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
              ],
            },
          },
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
      name: { kind: "Name", value: "DirectMessage" },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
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
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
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
        ],
      },
    },
  ],
} as unknown as DocumentNode<DirectMessagesQuery, DirectMessagesQueryVariables>;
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
            name: { kind: "Name", value: "UserMessageInput" },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createUserMessage" },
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
      name: { kind: "Name", value: "DirectMessage" },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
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
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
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
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  PostDirectMessageMutation,
  PostDirectMessageMutationVariables
>;
export const OnDirectMessageListDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnDirectMessageList" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "senderId" },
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
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateUserMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "senderId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "senderId" },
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
              {
                kind: "Argument",
                name: { kind: "Name", value: "space" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "space" },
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
      name: { kind: "Name", value: "DirectMessage" },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "receiverProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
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
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "space" } },
          { kind: "Field", name: { kind: "Name", value: "receiverId" } },
          { kind: "Field", name: { kind: "Name", value: "senderId" } },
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
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnDirectMessageListSubscription,
  OnDirectMessageListSubscriptionVariables
>;
export const ConversationsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Conversations" },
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
            name: { kind: "Name", value: "listChatsUsers" },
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
                      name: { kind: "Name", value: "limit" },
                      value: { kind: "IntValue", value: "10" },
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
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participants" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Participant" },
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
      name: { kind: "Name", value: "Participant" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatParticipant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "message" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "receiverId" } },
                { kind: "Field", name: { kind: "Name", value: "senderId" } },
              ],
            },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "user" },
            name: { kind: "Name", value: "userProfile" },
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
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<ConversationsQuery, ConversationsQueryVariables>;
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
            name: { kind: "Name", value: "onUserMessageCreatedByParticipant" },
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
                  name: { kind: "Name", value: "Participant" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Participant" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "ChatParticipant" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "message" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "content" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "receiverId" } },
                { kind: "Field", name: { kind: "Name", value: "senderId" } },
              ],
            },
          },
          {
            kind: "Field",
            alias: { kind: "Name", value: "user" },
            name: { kind: "Name", value: "userProfile" },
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
          { kind: "Field", name: { kind: "Name", value: "targetUserId" } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnDirectMessageSubscription,
  OnDirectMessageSubscriptionVariables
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
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "SearchContextInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listSearchContext" },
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
                        name: { kind: "Name", value: "createdAt" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "senderProfile" },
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
            alias: { kind: "Name", value: "userSpecificPosts" },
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
                      value: { kind: "IntValue", value: "50" },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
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
                  name: { kind: "Name", value: "RoomDetails" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoomDetails" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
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
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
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
                  name: { kind: "Name", value: "RoomDetails" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoomDetails" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "SpaceRoomPopulated" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
          { kind: "Field", name: { kind: "Name", value: "description" } },
          { kind: "Field", name: { kind: "Name", value: "isPrivate" } },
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
          { kind: "Field", name: { kind: "Name", value: "discoveryImage" } },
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
          { kind: "Field", name: { kind: "Name", value: "slug" } },
          { kind: "Field", name: { kind: "Name", value: "name" } },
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
        ],
      },
    },
  ],
} as unknown as DocumentNode<CreateRoomMutation, CreateRoomMutationVariables>;
export const ListMessagesForRoomDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "ListMessagesForRoom" },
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
              name: { kind: "Name", value: "RoomMessageInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listMessagesForRoom" },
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
                  name: { kind: "Name", value: "roomInfo" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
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
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
              ],
            },
          },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
  ListMessagesForRoomQuery,
  ListMessagesForRoomQueryVariables
>;
export const SaveMessageDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "SaveMessage" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "input" },
          },
          type: {
            kind: "NamedType",
            name: { kind: "Name", value: "PinMessageInput" },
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
} as unknown as DocumentNode<SaveMessageMutation, SaveMessageMutationVariables>;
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
      name: { kind: "Name", value: "Shelf" },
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
      name: { kind: "Name", value: "Shelf" },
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
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "roomId" },
          },
          type: { kind: "NamedType", name: { kind: "Name", value: "String" } },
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
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "roomSlug" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "roomId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "spaceId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "spaceId" },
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
      name: { kind: "Name", value: "Shelf" },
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
      name: { kind: "Name", value: "Shelf" },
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
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "media" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "type" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mediaType" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "hash" },
                            },
                            {
                              kind: "Field",
                              alias: { kind: "Name", value: "title" },
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "thumbnail" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "downloadUrl" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "size" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "customThumbnail" },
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
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "media" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "url" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "type" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "image" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "mediaType" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "hash" },
                            },
                            {
                              kind: "Field",
                              alias: { kind: "Name", value: "title" },
                              name: { kind: "Name", value: "name" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "thumbnail" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "downloadUrl" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "location" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "size" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "customThumbnail" },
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
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<LinkPreviewQuery, LinkPreviewQueryVariables>;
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
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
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
                {
                  kind: "Field",
                  name: { kind: "Name", value: "media" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "access" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "mediaType" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "hash" } },
                      {
                        kind: "Field",
                        alias: { kind: "Name", value: "title" },
                        name: { kind: "Name", value: "name" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "thumbnail" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "location" },
                      },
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
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "groupName" },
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
                        name: { kind: "Name", value: "pricing" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "cost" },
                            },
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
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetAMediaDataQuery, GetAMediaDataQueryVariables>;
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
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "createdAt" } },
                { kind: "Field", name: { kind: "Name", value: "modifiedAt" } },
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
                {
                  kind: "Field",
                  name: { kind: "Name", value: "media" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "access" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "description" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "url" } },
                      { kind: "Field", name: { kind: "Name", value: "type" } },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "mediaType" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "hash" } },
                      {
                        kind: "Field",
                        alias: { kind: "Name", value: "title" },
                        name: { kind: "Name", value: "name" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "thumbnail" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "location" },
                      },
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
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "_id" },
                            },
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "groupName" },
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
                        name: { kind: "Name", value: "pricing" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
                            {
                              kind: "Field",
                              name: { kind: "Name", value: "cost" },
                            },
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
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  EditAMediaDataMutation,
  EditAMediaDataMutationVariables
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
                {
                  kind: "Field",
                  name: { kind: "Name", value: "participantsSettings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "chatHistory" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "directMessage" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "location" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "meetCall" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "profileView" },
                      },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "streamSettings" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createPosts" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "createRooms" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "inviteParticipants" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "libraryCollections" },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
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
                        name: { kind: "Name", value: "Space" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "members" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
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
                { kind: "Field", name: { kind: "Name", value: "total" } },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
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
                        name: { kind: "Name", value: "Space" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "members" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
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
                { kind: "Field", name: { kind: "Name", value: "total" } },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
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
            name: { kind: "Name", value: "getAllRecentSpaces" },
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
                        name: { kind: "Name", value: "Space" },
                      },
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "members" },
                        selectionSet: {
                          kind: "SelectionSet",
                          selections: [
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
                { kind: "Field", name: { kind: "Name", value: "total" } },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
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
          { kind: "Field", name: { kind: "Name", value: "isEnabledJoin" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "isPublishedToDiscovery" },
          },
          { kind: "Field", name: { kind: "Name", value: "spaceType" } },
          { kind: "Field", name: { kind: "Name", value: "spaceAccess" } },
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
export const TenantDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Tenant" },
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
                { kind: "Field", name: { kind: "Name", value: "logo" } },
                { kind: "Field", name: { kind: "Name", value: "banner" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "primaryColor" },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "secondaryColor" },
                },
                { kind: "Field", name: { kind: "Name", value: "hubCover" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<TenantQuery, TenantQueryVariables>;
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
export const RepliesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "Replies" },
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
              name: { kind: "Name", value: "ReplyMessageInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listReplyMessages" },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
} as unknown as DocumentNode<RepliesQuery, RepliesQueryVariables>;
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
          {
            kind: "Field",
            name: { kind: "Name", value: "senderProfile" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "fileName" } },
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "files" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "name" } },
                { kind: "Field", name: { kind: "Name", value: "type" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "parentId" } },
          { kind: "Field", name: { kind: "Name", value: "isPinned" } },
          { kind: "Field", name: { kind: "Name", value: "totalReplies" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "link" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  alias: { kind: "Name", value: "title" },
                  name: { kind: "Name", value: "name" },
                },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                { kind: "Field", name: { kind: "Name", value: "link" } },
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
            name: { kind: "Name", value: "siblingMessage" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "senderProfile" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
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
            name: { kind: "Name", value: "blogs" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "slug" } },
                { kind: "Field", name: { kind: "Name", value: "title" } },
                { kind: "Field", name: { kind: "Name", value: "images" } },
                { kind: "Field", name: { kind: "Name", value: "description" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "author" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "Field",
                        name: { kind: "Name", value: "displayName" },
                      },
                      { kind: "Field", name: { kind: "Name", value: "image" } },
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
export const DeletePostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "DeletePost" },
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
              name: { kind: "Name", value: "PinMessageInput" },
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
} as unknown as DocumentNode<DeletePostMutation, DeletePostMutationVariables>;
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
              kind: "NamedType",
              name: { kind: "Name", value: "inviteInputData" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createInvite" },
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
