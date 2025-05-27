import { createContext } from "react";
import {
  PreviewActions,
  PreviewBackgroundType,
  PreviewBlurLevel,
  PreviewState,
} from "@av-meetup-react/types";
import { BackgroundOptions, ProcessorWrapper } from "@livekit/track-processors";
import { LocalVideoTrack } from "livekit-client";

// Define a default state and actions
const defaultPreviewState: PreviewState = {
  isCameraEnabled: false,
  isMicrophoneEnabled: false,
  activeDeviceMap: {
    camera: undefined,
    microphone: undefined,
    speaker: undefined,
  },
  localTracks: [],
  microphoneLevel: 0,
  backgroundType: "none",
  blurLevel: null,
  virtualBackgroundUrl: null,
};

const defaultPreviewActions: PreviewActions = {
  enableCamera: async () => {},
  disableCamera: async () => {},
  enableMicrophone: async () => {},
  disableMicrophone: async () => {},
  switchCameraDevice: async () => {},
  switchMicrophoneDevice: async () => {},
  switchSpeakerDevice: async () => {},
  exitPreview: () => {},
  applyProcessorToTrack: async (
    track: LocalVideoTrack,
    type?: PreviewBackgroundType,
    level?: PreviewBlurLevel,
    url?: string | null,
  ): Promise<void> => {
    return;
  },
  setBackgroundType: () => {},
  setBlurLevel: () => {},
  setVirtualBackgroundUrl: () => {},
  applyVirtualBackgroundProcessor: (url: string) =>
    Promise.resolve(null as any),
  applyBlurProcessor: (level: PreviewBlurLevel) => Promise.resolve(null as any),
};

const PreviewContext = createContext<{
  state: PreviewState;
  actions: PreviewActions;
}>({
  state: defaultPreviewState,
  actions: defaultPreviewActions,
});

export default PreviewContext;
