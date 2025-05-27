import { LocalTrack, LocalVideoTrack, Track } from "livekit-client";
import {
  PreviewBackgroundType,
  PreviewBlurLevel,
} from "@av-meetup-react/types/session-storage-type";
import { BackgroundOptions, ProcessorWrapper } from "@livekit/track-processors";
import { Dispatch, SetStateAction } from "react";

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
  virtualBackgroundUrl: string | null;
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
  applyBlurProcessor: (
    level: PreviewBlurLevel,
  ) => Promise<ProcessorWrapper<BackgroundOptions> | null>;

  applyVirtualBackgroundProcessor: (
    url: string,
  ) => Promise<ProcessorWrapper<BackgroundOptions> | null>;

  setBackgroundType: Dispatch<SetStateAction<PreviewBackgroundType>>;
  setBlurLevel: Dispatch<SetStateAction<PreviewBlurLevel>>;
  setVirtualBackgroundUrl: Dispatch<SetStateAction<string | null>>;

  applyProcessorToTrack: (
    track: LocalVideoTrack,
    type?: PreviewBackgroundType,
    level?: PreviewBlurLevel,
    url?: string | null,
  ) => Promise<void>;
}
