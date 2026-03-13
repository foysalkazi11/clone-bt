"use client";

import { createContext } from "react";
import { Observable, Subject } from "rxjs";
import {
  ApplyPreviewChangesOverrides,
  MeetupActions,
  MeetupDataStreamRoomEvents,
  MeetupDataStreamEventsRoomMessage,
  MeetupLiveObservable,
  MeetupLiveSubject,
  MeetupState,
} from "../../types";
import { LocalTrack } from "livekit-client";

import { MeetupService } from "@av-meetup-core/services";
import {
  GuestJoinMeetupInput,
  JoinMeetupGuestResponse,
  JoinMeetupResponse,
} from "@av-meetup-core/schemas";
import {
  AVMeetup,
  AVPermissions,
  ChangeLayoutInput,
  MeetupEndReminder,
} from "@av-meetup-core/types";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import { DataPublishOptions } from "livekit-client";

// ✅ Default Meetup State
const defaultState: MeetupState = {
  isAuthenticated: false,
  isConnected: false,
  isPinned: false,
  isActive: false,
  isMicrophoneEnabled: false,
  isRecording: false,
  isWhisperMicrophoneEnabled: true,
  isCameraEnabled: false,
  isSpeakerEnabled: true,
  isScreenShared: false,
  isCanvasStarted: false,
  remoteParticipant: [],
  room: undefined,
  activeDeviceMap: {
    microphone: undefined,
    camera: undefined,
    speaker: undefined,
  },
  localTracks: [],
  layout: "",
  pinnedSpeakers: [],
  presenters: [],
  isPreviewActive: false,
  participantsInfo: [],
  dataChannel: new RxTypedEmitter<MeetupDataStreamEventsRoomMessage>(),
};

// ✅ Updated `MeetupContextType` with `whisperRoom`
export interface MeetupContextType {
  state: MeetupState;
  actions: MeetupActions;
  permissions: AVPermissions;
  subjects: MeetupLiveSubject;
  observers: MeetupLiveObservable;
  service?: Omit<MeetupService, "joinMeetup" | "exitForAll" | "changeLayout">;
}

// ✅ Default Actions Implementation
const defaultActions: MeetupActions = {
  getLocalTracks: async (): Promise<LocalTrack[]> => {
    console.log("Fetching local tracks...");
    return [];
  },
  changeLayout: async (data: ChangeLayoutInput) => {
    console.log("changeLayout:", data);
    return {} as AVMeetup;
  },
  joinMeetup: async (
    meetupId: string,
    spaceId: string,
    options?: { audio?: boolean; video?: boolean },
  ) => {
    console.log("joinMeetup:", meetupId, spaceId);
    return {} as JoinMeetupResponse["joinMeetup"];
  },
  joinMeetupAsGuest: async (data: GuestJoinMeetupInput) => {
    console.log("joinMeetupAsGuest:", data);
    return {} as JoinMeetupGuestResponse["joinMeetupAsGuest"];
  },
  exitForAll: async (meetupId: string) => console.log("exitForAll:", meetupId),
  leaveMeetup: async () => ({ message: "", state: false }),
  enableCamera: () => console.log("camera enabled"),
  disableCamera: async () => console.log("camera disabled"),
  enableMicrophone: async () => console.log("microphone enabled"),
  disableMicrophone: async () => console.log("microphone disabled"),
  startScreenShare: () => console.log("screen share started"),
  stopScreenShare: () => console.log("screen share stopped"),
  enableCanvas: () => console.log("canvas enabled"),
  disableCanvas: () => console.log("canvas disabled"),
  switchCameraDevice: (deviceId: string) =>
    console.log("Switched camera:", deviceId),
  switchMicrophoneDevice: (deviceId: string) =>
    console.log("Switched mic:", deviceId),
  switchSpeakerDevice: (deviceId: string) =>
    console.log("Switched speaker:", deviceId),
  stay: (time: number) => console.log("stay time:", time),
  leave: (meetupId: string) => console.log("leaving meetup", meetupId),
  pause: (disableSpeaker: boolean) =>
    console.log("media stream paused", disableSpeaker),
  resume: () => console.log("media stream resumed"),
  applyPreviewChanges: (_overrides?: ApplyPreviewChangesOverrides) =>
    console.log("preview changes applied"),
  emitDataMessage: async <EventType extends keyof MeetupDataStreamRoomEvents>(
    event: EventType,
    data: MeetupDataStreamRoomEvents[EventType],
    options?: DataPublishOptions,
  ) => console.log("emitDataMessage:", event, data, options),
  getIsMicrophoneEnabled: () => {
    return true;
  },
  getIsCameraEnabled: () => {
    return true;
  },
  getIsScreenShared: () => {
    return true;
  },
  increaseVolume: () => console.log("volume increased"),
  decreaseVolume: () => console.log("volume decreased"),
};

// ✅ Default Permissions
const defaultPermissions: AVPermissions = {
  canAddParticipants: false,
  canRemoveParticipants: false,
  canCloseMeetForAll: false,
  canEnableCamera: false,
  canDisableCamera: false,
  canEnableMicrophone: false,
  canDisableMicrophone: false,
  canMuteParticipantAudio: false,
  canMuteParticipantVideo: false,
  canPassMic: false,
  canPassVideo: false,
  canShareScreen: false,
  canManageBreakoutRooms: false,
  canCreateShelf: false,
  canAddToShelf: false,
  canManageLayouts: false,
  canAddOffers: false,
  canCreateBlog: false,
  canCreateCanvasPages: false,
};

// ✅ Meetup Context with WhisperRoom Support
export const MeetupContext = createContext<MeetupContextType>({
  state: defaultState,
  actions: defaultActions,
  permissions: defaultPermissions,
  subjects: {
    roomDisconnect: new Subject<string>(),
    updateParticipants: new Subject<boolean>(),
  },
  observers: {
    activityObserver: new Observable<boolean>(),
    meetupEndObserver: new Observable<MeetupEndReminder>(),
  },
});
