import { LocalTrack, Track } from "livekit-client";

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
  applyPreviewChanges(): void;
  cancelPreviewChanges(): void;
}

