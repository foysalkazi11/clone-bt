import {
  AudioTrack,
  Participant,
  TrackPublication,
  VideoTrack,
} from "livekit-client";
import { AVMeetupParticipantRoleType } from "@av-meetup-core/enums";
import { AVPermissions } from "@av-meetup-core/types";

export interface ParticipantState {
  isPinned: boolean;
  isPaused: boolean;
  isAudioEnabled: boolean;
  isAudioMuted: boolean;
  isVideoEnabled: boolean;
  isVideoMuted: boolean;
  isScreenShared: boolean;
  isSpeaking: boolean;
  title?: string;
  identity?: string;
  isLocal?: boolean;
  participant?: Participant;
  videoPublication?: TrackPublication;
  videoTrack?: VideoTrack;
  audioPublication?: TrackPublication;
  audioTrack?: AudioTrack;
  screenSharePublication?: TrackPublication;
  screenShareTrack?: VideoTrack;
  userInfo: MeetupParticipantMetadata;
}

export interface ParticipantActions {
  pinParticipant(): Promise<void>;
  unpinParticipant(): Promise<void>;
}

export interface MeetupRoomMetadata {
  layout: string;
  pinnedSpeakers: string[];
}

export interface MeetupParticipantMetadata {
  role: AVMeetupParticipantRoleType;
  id: string;
  uid: string;
  userId: string;
  image: string;
  displayName: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  permissions: AVPermissions;
  isPinned: boolean;
  isPaused: boolean;
  [key: string]: string | boolean | number | AVPermissions;
}
