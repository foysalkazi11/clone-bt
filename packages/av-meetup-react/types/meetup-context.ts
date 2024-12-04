import {
  LocalParticipant,
  LocalTrack,
  Participant,
  RemoteParticipant,
  Room,
  Track,
} from "livekit-client";
import { Observable, Subject } from "rxjs";
import { CanvasAction } from "./canvas-meetup-types";

import { JoinMeetupResponse } from "@av-meetup-core/schemas";
import {
  AVMeetup,
  AVParticipant,
  ChangeLayoutInput,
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
  presenters: Participant[];
  isPreviewActive: boolean;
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
  pauseMediaStream(): void;
  resumeMediaStream(): void;
  applyPreviewChanges(): void;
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
}

export enum AudioQuality {
  Normal = "normal",
  HD = "hd",
  Studio = "studio",
}
