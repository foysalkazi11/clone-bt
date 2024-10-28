'use client';

import { createContext } from 'react';
import { PreviewActions, PreviewState } from "@av-meetup-react/types";

const defaultState: PreviewState = {
  isMicrophoneEnabled: false,
  isCameraEnabled: false,
  room: undefined,
  activeDeviceMap: {
    microphone: undefined,
    camera: undefined,
    speaker: undefined,
  },
  localTracks: [],
};

export interface PreviewContextType {
  state: PreviewState;
  actions: PreviewActions;
}

const defaultActions: PreviewActions = {
  getLocalTracks: async () => {
    return [];
  },
  enableCamera() {
    console.log('camera enabled');
  },
  disableCamera() {
    console.log('camera disabled');
  },
  enableMicrophone() {
    console.log('microphone enabled');
  },
  exitPreview() {
    console.log('microphone enabled');
  },
  disableMicrophone() {
    console.log('microphone disabled');
  },
  switchCameraDevice(deviceId: string) {
    console.log(deviceId);
  },
  switchMicrophoneDevice(deviceId: string) {
    console.log(deviceId);
  },
};

const PreviewContext = createContext<PreviewContextType>({
  state: defaultState,
  actions: defaultActions,
});

export default PreviewContext;
