import { LocalTrack, Room, Track } from 'livekit-client';

interface ActiveDeviceMap {
  microphone: string;
  camera: string;
  speaker: string;
}

export interface PreviewState {
  isCameraEnabled: boolean;
  isMicrophoneEnabled: boolean;
  room?: Room;
  activeDeviceMap: Partial<ActiveDeviceMap>;
  localTracks: LocalTrack<Track.Kind>[];
}

export interface PreviewActions {
  getLocalTracks: () => Promise<LocalTrack[]>;
  enableCamera(): void;
  disableCamera(): void;
  enableMicrophone(): void;
  disableMicrophone(): void;
  switchCameraDevice(deviceId: string): void;
  switchMicrophoneDevice(deviceId: string): void;
  exitPreview(): void;
}
