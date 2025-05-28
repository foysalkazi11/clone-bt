import { createContext } from "react";
import { PreviewActions, PreviewState } from "@av-meetup-react/types";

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
  virtualBackgroundUrl: undefined,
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
  updateBackgroundType: async (_value) => {},
  updateBlurLevel: async (_value) => {},
  updateVirtualBackgroundUrl: async (_url) => {},
};

const PreviewContext = createContext<{
  state: PreviewState;
  actions: PreviewActions;
}>({
  state: defaultPreviewState,
  actions: defaultPreviewActions,
});

export default PreviewContext;
