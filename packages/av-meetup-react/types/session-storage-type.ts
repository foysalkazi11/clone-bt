export interface AVSessionRoomState {
  isCameraEnabled: boolean;
  isMicrophoneEnabled: boolean;
  defaultCamera?: string;
  defaultMicrophone?: string;
  defaultSpeaker?: string;
}

export interface AVStorageMap {
  [key: string]: unknown; // Add an index signature
  "session-state": AVSessionRoomState;
}

export interface AVSessionUpdateState {
  isCameraEnabled?: boolean;
  isMicrophoneEnabled?: boolean;
  defaultCamera?: string;
  defaultMicrophone?: string;
  defaultSpeaker?: string;
}
