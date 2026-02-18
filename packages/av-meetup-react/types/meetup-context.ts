import {
  DataPublishOptions,
  LocalParticipant,
  LocalTrack,
  Participant,
  RemoteParticipant,
  Room,
  Track,
} from "livekit-client";
import { Observable, Subject } from "rxjs";

import {
  GuestJoinMeetupInput,
  JoinMeetupGuestResponse,
  JoinMeetupResponse,
} from "@av-meetup-core/schemas";
import {
  AVMeetup,
  AVMeetupSession,
  AVParticipant,
  ChangeLayoutInput,
  MeetupEndReminder,
} from "@av-meetup-core/types";
import {
  AVMeetupModeStatus,
  AVMeetupParticipantRoleType,
  AVMeetupType,
} from "@av-meetup-core/enums";
import { MeetupParticipantMetadata } from "@av-meetup-react/types/meetup-participant-context";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import { AVWhisperRoom } from "@av-meetup-core/objects";
import {
  MeetupDataStreamEventsRoomMessage,
  MeetupDataStreamRoomEvents,
} from "@av-meetup-react/types/meetup-data-streams-room";
import {
  PreviewBackgroundType,
  PreviewBlurLevel,
} from "@av-meetup-react/types/session-storage-type";

export interface RoomInput {
  name: string;
  emptyTimeout?: number;
  departureTimeout?: number;
}

export interface InternalState {
  isInit: boolean;
}

interface ActiveDeviceMap {
  microphone: string;
  camera: string;
  speaker: string;
}

export interface MeetupState {
  isAuthenticated: boolean;
  isConnected: boolean;
  isCameraEnabled: boolean;
  isSpeakerEnabled: boolean;
  isActive: boolean;
  isRecording: boolean;
  isWhisperMicrophoneEnabled: boolean;
  isMicrophoneEnabled: boolean;
  isScreenShared: boolean;
  isCanvasStarted: boolean;
  localParticipant?: LocalParticipant;
  remoteParticipant: RemoteParticipant[];
  room?: Room;
  whisperRoom?: AVWhisperRoom;
  activeDeviceMap: Partial<ActiveDeviceMap>;
  localTracks: LocalTrack<Track.Kind>[];
  layout: string;
  pinnedSpeakers: string[];
  isPinned: boolean;
  presenters: Participant[];
  participantsInfo: MeetupParticipantMetadata[];
  isPreviewActive: boolean;
  session?: AVMeetupSession;
  dataChannel: Omit<RxTypedEmitter<MeetupDataStreamEventsRoomMessage>, "emit">;
  backgroundType?: PreviewBackgroundType;
  blurLevel?: PreviewBlurLevel | "none";
  virtualBackgroundUrl?: string | "none";
  meetupId?: string;
  spaceId?: string;
}

/** Overrides for applyPreviewChanges; when provided, used instead of reading session storage. */
export interface ApplyPreviewChangesOverrides {
  defaultCamera?: string;
  defaultMicrophone?: string;
  defaultSpeaker?: string;
  isCameraEnabled?: boolean;
  isMicrophoneEnabled?: boolean;
}

export interface CreateTokenResponse {
  token: string;
  serverUri: string;
}

export interface LeaveMeetupResponse {
  state: boolean;
  message: string;
}

export interface MeetupActions {
  getLocalTracks: () => Promise<LocalTrack[]>;
  joinMeetup: (
    meetupId: string,
    spaceId: string,
    options?: { audio?: boolean; video?: boolean },
  ) => Promise<JoinMeetupResponse["joinMeetup"]>;
  joinMeetupAsGuest: (
    data: GuestJoinMeetupInput,
  ) => Promise<JoinMeetupGuestResponse["joinMeetupAsGuest"]>;
  leaveMeetup: () => Promise<LeaveMeetupResponse>;
  exitForAll: (meetupId: string) => Promise<void>;

  changeLayout(data: ChangeLayoutInput): Promise<AVMeetup>;

  enableCamera(): void;

  disableCamera(): Promise<void>;

  enableMicrophone(): Promise<void>;

  disableMicrophone(): Promise<void>;

  startScreenShare(): void;

  stopScreenShare(): void;

  enableCanvas(): void;

  disableCanvas(): void;

  switchCameraDevice(deviceId: string): void;

  switchMicrophoneDevice(deviceId: string): void;

  switchSpeakerDevice(deviceId: string): void;

  stay(time: number): void;

  leave(meetupId: string): void;

  pause(disableSpeaker?: boolean): void;

  resume(): void;

  /** Optional overrides (e.g. from preview state) take precedence over session storage when applying. */
  applyPreviewChanges(overrides?: ApplyPreviewChangesOverrides): void;
  increaseVolume(): void;
  decreaseVolume(): void;
  getIsMicrophoneEnabled(): boolean;
  getIsCameraEnabled(): boolean;
  getIsScreenShared(): boolean;
  emitDataMessage<EventType extends keyof MeetupDataStreamRoomEvents>(
    event: EventType,
    data: MeetupDataStreamRoomEvents[EventType],
    options?: DataPublishOptions,
  ): Promise<void>;
}

export type Identifier = {
  email?: string;
  _id?: string;
  userId?: string;
};

export type MeetupParticipant = {
  email: string;
  role: AVMeetupParticipantRoleType;
  userId: string;
  metadata?: Metadata;
};

export type Metadata = {
  [key: string]: string | number | boolean | Date | Metadata | Metadata[];
};

export interface Meetup {
  id?: string;
  title: string;
  description?: string;
  type: AVMeetupType;
  participants: AVParticipant[];
  creatorId: string;
  status: AVMeetupModeStatus;
  startTime?: Date;
  endTime?: Date;
  duration?: number;
  spaceId: string;
  tenantId: string;
  metadata?: Record<string, string>;
}

export interface MeetupLiveSubject {
  roomDisconnect: Subject<string>;
  updateParticipants: Subject<boolean>;
}

export interface MeetupLiveObservable {
  activityObserver: Observable<boolean>;
  meetupEndObserver: Observable<MeetupEndReminder>;
}

export enum AudioQuality {
  Normal = "normal",
  HD = "hd",
  Studio = "studio",
}
