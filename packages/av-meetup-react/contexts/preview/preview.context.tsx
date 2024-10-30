import { createContext } from 'react';
import { PreviewActions, PreviewState } from "@av-meetup-react/types";

// Define a default state and actions
const defaultPreviewState: PreviewState = {
  room: undefined,
  isCameraEnabled: false,
  isMicrophoneEnabled: false,
  activeDeviceMap: {
    camera: undefined,
    microphone: undefined,
    speaker: undefined,
  },
  localTracks: [],
};

const defaultPreviewActions: PreviewActions = {
  enableCamera: async () => {},
  disableCamera: async () => {},
  enableMicrophone: async () => {},
  disableMicrophone: async () => {},
  switchCameraDevice: async () => {},
  switchMicrophoneDevice: async () => {},
  exitPreview: () => {},
};

const PreviewContext = createContext<{
  state: PreviewState;
  actions: PreviewActions;
}>({
  state: defaultPreviewState,
  actions: defaultPreviewActions,
});

export default PreviewContext;
