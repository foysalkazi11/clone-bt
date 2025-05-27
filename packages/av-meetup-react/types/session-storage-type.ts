export interface AVSessionRoomState {
  isCameraEnabled: boolean;
  isMicrophoneEnabled: boolean;
  defaultCamera?: string;
  defaultMicrophone?: string;
  defaultSpeaker?: string;
}

export type PreviewBlurLevel = "light" | "medium" | "strong" | "none" | null;
export type PreviewBackgroundType = "none" | "blur" | "virtual";
export type PreviewSettings = {
  backgroundType: PreviewBackgroundType;
  blurLevel: PreviewBlurLevel | "none";
  virtualBackgroundUrl: string | "none";
};

export interface AVStorageMap {
  [key: string]: unknown;
  "session-state": AVSessionRoomState;
  "preview-settings": PreviewSettings;
}

export interface AVSessionUpdateState {
  isCameraEnabled?: boolean;
  isMicrophoneEnabled?: boolean;
  defaultCamera?: string;
  defaultMicrophone?: string;
  defaultSpeaker?: string;
}
