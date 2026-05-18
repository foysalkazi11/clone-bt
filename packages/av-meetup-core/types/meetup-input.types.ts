import {
  AVMeetupDaysEnum,
  AVMeetupIntervalEnum,
  AVMeetupModeStatus,
  AVMeetupParticipantRoleType,
  AVMeetupType,
  DurationUnit,
  MeetingAccessLevel,
  WaitingRoomType,
} from "../enums";

export interface MeetupRecurrenceDto {
  interval: AVMeetupIntervalEnum;
  intervalCount: number;
  endAfterOccurrence: number;
  endDate?: Date;
  weeklyDays?: AVMeetupDaysEnum[];
  monthlyDate?: number;
  yearlyMonth?: number;
  yearlyDate?: number;
  monthlyWeek?: number;
  monthlyDay?: AVMeetupDaysEnum;
}

export interface Pagination {
  limit: number;
  offset: number;
}

export type SortOrder = "ASC" | "DESC";

export interface Sorting<T extends string = string> {
  by: T;
  order: SortOrder;
}

export type MeetupSortFields =
  | "createdAt"
  | "updatedAt"
  | "startedAt"
  | "title";

export interface FilterOptionsInput {
  spaceId?: string;
  roomId?: string;
  date?: Date;
  search?: string;
  status?: AVMeetupModeStatus[];
  startTime?: Date;
  endTime?: Date;
  title?: string;
  description?: string;
  type?: AVMeetupType[];
  duration?: number;
  durationUnit?: DurationUnit;
  tenantId?: string;
  metadata?: Record<string, string>;
  pagination?: Pagination;
  sort?: Sorting<MeetupSortFields>;
}

export interface CreateMeetupParticipantInput {
  email: string;
  id: string;
}

export interface WaitingRoomDto {
  enabled: boolean;
  participantsType: WaitingRoomType;
  waitForHost: boolean;
}

export interface MeetingAccessDto {
  level: MeetingAccessLevel;
  passcode?: string;
}

export interface CreatePermaLinkDto {
  metadata?: JSON;
  roomId: String;
  spaceId: String;
}

// Updated interface using enums
export interface CreateMeetupInput {
  spaceId: string | undefined;
  roomId?: string;
  title?: string;
  description?: string;
  everyone?: boolean;
  type: AVMeetupType;
  participants?: CreateMeetupParticipantInput[];
  recurrence?: MeetupRecurrenceDto;
  startTime?: Date;
  duration?: number;
  durationUnit?: DurationUnit;
  waitingRoom?: WaitingRoomDto;
  meetingAccess?: MeetingAccessDto;
}

export interface CreateParticipantDto {
  email: String;
  id: String;
}

export interface CreateDirectCallDto {
  roomId: String;
  title?: String;
  description?: String;
  spaceId: String;
  to: CreateParticipantDto[];
}

export interface MeetupUpdateInput {
  id?: string;
  title?: string;
  description?: string;
  type?: AVMeetupType;
  participants?: ParticipantType[];
  startTime?: Date;
  endTime?: Date;
  duration?: number;
  durationUnit?: DurationUnit;
  spaceId?: string;
  recurrence?: MeetupRecurrenceDto;
  waitingRoom?: WaitingRoomDto;
  meetingAccess?: MeetingAccessDto;
  metadata?: Record<string, string>;
}

export interface ParticipantType {
  _id?: string;
  displayName?: string;
  image?: string;
}

export interface ParticipantInput {
  meetupId: string;
  email: string;
}

export interface AddParticipantInput {
  meetupId: string;
  participants: AVParticipantInput[];
}

export interface AVParticipantInput {
  email: string;
  userId?: string;
  role?: AVMeetupParticipantRoleType;
  image?: string;
  displayName?: string;
}

export interface ChangeLayoutInput {
  meetupId: string;
  layout: string;
}

export interface PauseMeetupParticipantInput {
  room: string;
  participant: string;
  paused: boolean;
}

export interface PinSpeakerInput {
  room: string;
  speaker: string;
}

export interface UnpinSpeakerInput {
  room: string;
  speaker: string;
}

export interface UpdateParticipantRoleInput {
  meetupId: string;
  email: string;
  newRole: AVMeetupParticipantRoleType;
}

export interface KickParticipantInput {
  roomName: string;
  identity: string;
}

export interface KickTheParticipantInput {
  meetupId: string;
  userId?: string;
}

export interface GetGuestMeetupInput {
  id: string;
  passcode: string;
}
