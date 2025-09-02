import {
  ActivityStatusEnum,
  AVMeetupDaysEnum,
  AVMeetupEndStatus,
  AVMeetupIntervalEnum,
  AVMeetupModeStatus,
  AVMeetupParticipantRoleType,
  AVMeetupType,
  DurationUnit,
  MeetingJoinStatusEnum,
  MeetupOccurrenceStatusEnum,
  MeetupSessionStateEnum,
} from "../enums";
import {
  MeetingAccessDto,
  WaitingRoomDto,
} from "@av-meetup-core/types/meetup-input.types";

export interface MeetupRecurrence {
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
export interface MeetupOccurrence {
  date: Date;
  didOccur: Boolean;
  duration: number;
  endedAt: Date;
  oid: String;
  startedAt: Date;
  status: MeetupOccurrenceStatusEnum;
}

export interface AVMeetup {
  id?: string;
  uid?: string;
  title: string;
  description?: string;
  type: AVMeetupType;
  participants: AVParticipant[];
  creatorId: string;
  status: AVMeetupModeStatus;
  activityStatus: ActivityStatusEnum;
  startTime?: Date;
  endTime?: Date;
  duration?: number;
  durationUnit?: DurationUnit;
  spaceId: string;
  meetingUniqueId: string;
  tenantId: string;
  roomId: string;
  recurring: boolean;
  occurrences?: MeetupOccurrence[];
  recurrence?: MeetupRecurrence;
  waitingRoom?: WaitingRoomDto;
  meetingAccess?: MeetingAccessDto;
  shortId?: string;
  metadata?: Record<string, string>;
  session?: AVMeetupSession;
  isPaused?: boolean;
}

export interface PastMeetup {
  id?: string;
  title: string;
  type: AVMeetupType;
  description?: string;
  startTime?: Date;
  endTime?: Date;
  status?: string;
  spaceId: string;
  recurring: boolean;
  occurrences?: {
    date: Date;
    status: string;
  };
  everyone: boolean;
  session?: {
    _id: string;
  };
}

export interface AVSessionRequests {
  uuid?: string;
  clientId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  image?: string;
  displayName?: string;
  createdAt?: string;
  updatedAt?: string;
}

// export interface AVMeetupResponse {
//   _id?: string;
//   id?: string;
//   uid: string;
//   title?: string;
//   description?: string;
//   type: AVMeetupType;
//   participants: AVParticipant[];
//   creatorId: string;
//   status: AVMeetupModeStatus;
//   startTime?: Date;
//   endTime?: Date;
//   duration?: number;
//   durationUnit?: DurationUnit;
//   spaceId: string;
//   tenantId: string;
//   roomId?: string;
//   everyone: boolean;
//   session?: AVMeetupSession | string; // If it's populated, it's an AVMeetupSession, otherwise just the ID
//   recurring: boolean;
//   shortId: string;
//   recurrence?: MeetupRecurrence;
//   activityStatus: ActivityStatusEnum;
//   occurrences: MeetupOccurrence[];
//   waitingRoom?: WaitingRoomDto;
//   meetingAccess?: MeetingAccessDto;
//   metadata?: Record<string, any>;
// }
export interface AVMeetupSession {
  _id?: string;
  sid?: string;
  meetup?: AVMeetup;
  occurrence?: string;
  state: MeetupSessionStateEnum;
  createdAt?: Date;
  updatedAt?: Date;
  endedAt?: Date;
  startedAt?: Date;
  closedAt?: Date;
  participants?: AVParticipant[];
  requests?: AVSessionRequests[];
  activeParticipants?: AVParticipant[];
}

export interface AVMeetupWithSession {
  meetup: AVMeetup;
  session: AVMeetupSession;
}

export interface AVParticipant {
  id?: string;
  uid?: string;
  email?: string;
  userId?: string;
  role?: AVMeetupParticipantRoleType;
  userType?: string;
  image?: string;
  displayName?: string;
  permissions: AVPermissions;
  meetingJoinStatus?: MeetingJoinStatusEnum;
  note?: string;
}

export interface MeetupEndReminder {
  type: AVMeetupEndStatus;
  remainingTime: number;
}

export type AVPermissions = {
  canAddParticipants: boolean;
  canRemoveParticipants: boolean;
  canCloseMeetForAll: boolean;
  canEnableCamera: boolean;
  canDisableCamera: boolean;
  canEnableMicrophone: boolean;
  canDisableMicrophone: boolean;
  canMuteParticipantAudio: boolean;
  canMuteParticipantVideo: boolean;
  canPassMic: boolean;
  canPassVideo: boolean;
  canShareScreen: boolean;
  canManageBreakoutRooms: boolean;
  canCreateShelf: boolean;
  canAddToShelf: boolean;
  canManageLayouts: boolean;
  canAddOffers: boolean;
  canCreateBlog: boolean;
  canCreateCanvasPages: boolean;
  role?: AVMeetupParticipantRoleType;
  userType?: string;
};

export type MyActiveMeetupResponse = {
  creatorId: string;
  description: string;
  duration: number;
  durationUnit: DurationUnit;
  email: string;
  id: string;
  isPaused: boolean;
  recurring: boolean;
  roomId: string;
  spaceId: string;
  status: string;
  tenantId: string;
  title: string;
  type: AVMeetupType;
  uid: string;
  userId: string;
  spaceName: string;
  roomName: string;
};
