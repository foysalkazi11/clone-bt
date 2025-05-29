import { LocalTrack, Track } from "livekit-client";
import {
  PreviewBackgroundType,
  PreviewBlurLevel,
} from "@av-meetup-react/types/session-storage-type";

interface ActiveDeviceMap {
  microphone: string;
  camera: string;
  speaker: string;
}

export interface PreviewState {
  isCameraEnabled: boolean;
  isMicrophoneEnabled: boolean;
  activeDeviceMap: Partial<ActiveDeviceMap>;
  localTracks: LocalTrack<Track.Kind>[];
  microphoneLevel: number;
  backgroundType: PreviewBackgroundType;
  blurLevel: PreviewBlurLevel;
  virtualBackgroundUrl: string | undefined;
}

export interface PreviewActions {
  enableCamera(): void;
  disableCamera(): void;
  enableMicrophone(): void;
  disableMicrophone(): void;
  switchCameraDevice(deviceId: string): void;
  switchMicrophoneDevice(deviceId: string): void;
  switchSpeakerDevice(deviceId: string): void;
  exitPreview(): void;
  updateBackgroundType(value: "none" | "blur" | "virtual"): Promise<void>;
  updateBlurLevel(value: null | "light" | "medium" | "strong"): Promise<void>;
  updateVirtualBackgroundUrl(url: string | undefined): Promise<void>;
}
