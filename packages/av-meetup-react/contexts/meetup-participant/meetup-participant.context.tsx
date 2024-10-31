"use client";

import { createContext } from "react";
import { ParticipantState } from "../../types";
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
};

const defaultState: ParticipantState = {
  isPinned: false,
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
    image: "",
    displayName: "",
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    isPinned: false,
    permissions: defaultPermissions,
  },
};

export interface MeetupParticipantContextInterface {
  state: ParticipantState;
}

export const MeetupParticipantContext =
  createContext<MeetupParticipantContextInterface>({
    state: defaultState,
  });
