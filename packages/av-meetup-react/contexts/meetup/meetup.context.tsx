"use client";

import { createContext } from "react";
import { Observable, Subject } from "rxjs";
import {
  CanvasAction,
  MeetupActions,
  MeetupLiveObserver,
  MeetupLiveSubject,
  MeetupState,
} from "../../types";

import { MeetupService } from "@av-meetup-core/services";
import { JoinMeetupResponse } from "@av-meetup-core/schemas";
import {
  AVMeetup,
  AVPermissions,
  ChangeLayoutInput,
} from "@av-meetup-core/types";

const defaultState: MeetupState = {
  isAuthenticated: false,
  isConnected: false,
  isActive: false,
  isMicrophoneEnabled: false,
  isCameraEnabled: false,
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
};

export interface MeetupContextType {
  state: MeetupState;
  actions: MeetupActions;
  permissions: AVPermissions;
  observers: MeetupLiveObserver;
  subjects: MeetupLiveSubject;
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
  updateCanvasSubject(newCanvasData: CanvasAction) {
    console.log(newCanvasData);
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
  observers: {
    canvas: new Observable<CanvasAction>(),
  },
  subjects: {
    roomDisconnect: new Subject<string>(),
  },
});
