"use client";

import { createContext } from "react";
import { Observable, Subject } from "rxjs";
import {
  MeetupActions,
  MeetupDataChannelEvents,
  MeetupDataChannelEventsMessage,
  MeetupLiveObservable,
  MeetupLiveSubject,
  MeetupState,
} from "../../types";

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

const defaultState: MeetupState = {
  isAuthenticated: false,
  isConnected: false,
  isActive: false,
  isMicrophoneEnabled: false,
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
  dataChannel: new RxTypedEmitter<MeetupDataChannelEventsMessage>(),
};

export interface MeetupContextType {
  state: MeetupState;
  actions: MeetupActions;
  permissions: AVPermissions;
  subjects: MeetupLiveSubject;
  observers: MeetupLiveObservable;
  service?: Omit<MeetupService, "joinMeetup" | "exitForAll" | "changeLayout">;
}

const defaultActions: MeetupActions = {
  getLocalTracks: async () => {
    return [];
  },
  changeLayout(data: ChangeLayoutInput): Promise<AVMeetup> {
    console.log("changeLayout:", data);
    return {} as Promise<AVMeetup>;
  },

  joinMeetup: async (meetupId: string, spaceId: string) => {
    console.log("joinMeetup:", meetupId, spaceId);
    return {} as Promise<JoinMeetupResponse["joinMeetup"]>;
  },

  joinMeetupAsGuest: async (data: GuestJoinMeetupInput) => {
    console.log("joinMeetupAsGuest:", data);
    return {} as Promise<JoinMeetupGuestResponse["joinMeetupAsGuest"]>;
  },
  exitForAll: async (meetupId: string) => {
    console.log("joinMeetup:", meetupId);
  },
  leaveMeetup: async () => {
    console.log("left the meet");
    return { message: "", state: false };
  },
  enableCamera() {
    console.log("camera enabled");
  },
  disableCamera() {
    console.log("camera disabled");
  },
  enableMicrophone() {
    console.log("microphone enabled");
  },
  disableMicrophone() {
    console.log("microphone disabled");
  },
  startScreenShare() {
    console.log("screen share started");
  },
  stopScreenShare() {
    console.log("screen share stopped");
  },
  enableCanvas() {
    console.log("canvas enabled");
  },
  disableCanvas() {
    console.log("canvas disabled");
  },
  switchCameraDevice(deviceId: string) {
    console.log(deviceId);
  },
  switchMicrophoneDevice(deviceId: string) {
    console.log(deviceId);
  },
  switchSpeakerDevice(deviceId: string) {
    console.log(deviceId);
  },
  stay(time: number) {
    console.log(time);
  },
  leave(meetupId: string) {
    console.log("leaving meetup", meetupId);
  },
  pause(disableSpeaker: boolean) {
    console.log("media stream paused", disableSpeaker);
  },
  resume() {
    console.log("media stream resumed");
  },
  applyPreviewChanges() {
    console.log("preview changes applied");
  },
  async emitDataMessage<EventType extends keyof MeetupDataChannelEvents>(
    event: EventType,
    data: MeetupDataChannelEvents[EventType],
    options?: DataPublishOptions,
  ) {
    console.log("emitDataMessage:", event, data, options);
  },
};

const defaultPermissions = {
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
