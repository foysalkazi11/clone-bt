"use client";

import { createContext } from "react";
import { ParticipantActions, ParticipantState } from "../../types";
import { AVMeetupParticipantRoleType } from "@av-meetup-core/enums";

export const defaultPermissions = {
  canAddParticipants: false,
  canRemoveParticipants: false,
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
  canCloseMeetForAll: false,
};

const defaultState: ParticipantState = {
  isPinned: false,
  isPaused: false,
  isAudioEnabled: false,
  isAudioMuted: false,
  isVideoEnabled: false,
  isVideoMuted: false,
  isScreenShared: false,
  isSpeaking: false,
  userInfo: {
    role: AVMeetupParticipantRoleType.Guest,
    id: "",
    uid: "",
    userId: "",
    image: "",
    displayName: "",
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    isPinned: false,
    isPaused: false,
    permissions: { ...defaultPermissions },
  },
};

const defaultActions: ParticipantActions = {
  pinParticipant: async () => {},
  unpinParticipant: async () => {},
};

export interface MeetupParticipantContextInterface {
  state: ParticipantState;
  actions: ParticipantActions;
}

export const MeetupParticipantContext =
  createContext<MeetupParticipantContextInterface>({
    state: defaultState,
    actions: defaultActions,
  });
