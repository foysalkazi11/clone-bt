export type CameraStreamFilter =
  | {
      kind: "blur-background";
      level: "";
    }
  | {
      kind: "virtual-background";
      imagePath: string;
    };
export interface AVSessionRoomState {
  isCameraEnabled: boolean;
  isMicrophoneEnabled: boolean;
  defaultCamera?: string;
  defaultMicrophone?: string;
  defaultSpeaker?: string;
  backgroundType?: PreviewBackgroundType;
  blurLevel?: PreviewBlurLevel | "none";
  virtualBackgroundUrl?: string | "none";
}

export type PreviewBlurLevel = "light" | "medium" | "strong" | "none" | null;
export type PreviewBackgroundType = "none" | "blur" | "virtual";

export interface AVStorageMap {
  [key: string]: unknown;
  "session-state": AVSessionRoomState;
}

export interface AVSessionUpdateState {
  isCameraEnabled?: boolean;
  isMicrophoneEnabled?: boolean;
  defaultCamera?: string;
  defaultMicrophone?: string;
  defaultSpeaker?: string;
  backgroundType?: PreviewBackgroundType;
  blurLevel?: PreviewBlurLevel | "none";
  virtualBackgroundUrl?: string | "none";
}
