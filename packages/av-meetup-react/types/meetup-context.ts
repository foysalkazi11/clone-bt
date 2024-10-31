import {
  LocalParticipant,
  LocalTrack,
  RemoteParticipant,
  Room,
  Track,
} from "livekit-client";
import { Observable } from "rxjs";
import { CanvasAction } from "./canvas-meetup-types";

import { JoinMeetupResponse } from "@av-meetup-core/schemas";
import {
  AVMeetup,
  AVParticipant,
  ChangeLayoutInput,
  PinSpeakerInput,
  UnpinSpeakerInput,
} from "@av-meetup-core/types";
import {
  AVMeetupModeStatus,
  AVMeetupParticipantRoleType,
  AVMeetupType,
} from "@av-meetup-core/enums";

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
  isActive: boolean;
  isMicrophoneEnabled: boolean;
  isScreenShared: boolean;
  isCanvasStarted: boolean;
  localParticipant?: LocalParticipant;
  remoteParticipant: RemoteParticipant[];
  room?: Room;
  activeDeviceMap: Partial<ActiveDeviceMap>;
  localTracks: LocalTrack<Track.Kind>[];
  layout: string;
  pinnedSpeakers: string[];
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
  ) => Promise<JoinMeetupResponse["joinMeetup"]>;
  leaveMeetup: () => Promise<LeaveMeetupResponse>;
  exitForAll: (meetupId: string) => Promise<void>;
  changeLayout(data: ChangeLayoutInput): Promise<AVMeetup>;
  pinSpeaker(data: PinSpeakerInput): Promise<AVMeetup>;
  unpinSpeaker(data: UnpinSpeakerInput): Promise<AVMeetup>;
  enableCamera(): void;
  disableCamera(): void;
  enableMicrophone(): void;
  disableMicrophone(): void;
  startScreenShare(): void;
  stopScreenShare(): void;
  enableCanvas(): void;
  disableCanvas(): void;
  switchCameraDevice(deviceId: string): void;
  switchMicrophoneDevice(deviceId: string): void;
  switchSpeakerDevice(deviceId: string): void;
  updateCanvasSubject(newCanvasData: CanvasAction): void;
}

export type Identifier = {
  email?: string;
  _id?: string;
  bigTopaId?: string;
};

export type MeetupParticipant = {
  email: string;
  role: AVMeetupParticipantRoleType;
  bigTopaId: string;
  metadata?: Metadata;
};

export type Metadata = {
  [key: string]: string | number | boolean | Date | Metadata | Metadata[]; // Recursively allows nested objects and arrays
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

export type AVPermissions = {
  canAddParticipants: boolean;
  canRemoveParticipants: boolean;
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
};

export interface MeetupLiveObserver {
  canvas: Observable<CanvasAction | undefined>;
}
