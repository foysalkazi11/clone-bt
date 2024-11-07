"use client";

import { PropsWithChildren, useCallback, useEffect, useMemo } from "react";
import { PreviewManager } from "@av-meetup-core/utility";
import { PreviewActions } from "@av-meetup-react/types";
import PreviewContext from "@av-meetup-react/contexts/preview/preview.context";
import { useBehaviorSubject } from "@av-meetup-react/hooks";

function PreviewProvider({ children }: PropsWithChildren) {
  const previewManager = useMemo(() => new PreviewManager(), []);
  const localTracks = useBehaviorSubject(previewManager.tracks);
  const isCameraEnabled = useBehaviorSubject(previewManager.cameraEnabled);
  const isMicrophoneEnabled = useBehaviorSubject(
    previewManager.microphoneEnabled,
  );
  const activeDeviceMap = useBehaviorSubject(previewManager.activeDeviceMap);

  useEffect(() => {
    previewManager.startPreview();
    return () => {
      previewManager.stopPreview();
    };
  }, [previewManager]);

  const enableCamera = useCallback(async () => {
    await previewManager.setCameraEnabled(true);
  }, [previewManager]);

  const disableCamera = useCallback(async () => {
    await previewManager.setCameraEnabled(false);
  }, [previewManager]);

  const enableMicrophone = useCallback(async () => {
    await previewManager.setMicrophoneEnabled(true);
  }, [previewManager]);

  const disableMicrophone = useCallback(async () => {
    await previewManager.setMicrophoneEnabled(false);
  }, [previewManager]);

  const switchCameraDevice = useCallback(
    async (deviceId: string) => {
      await previewManager.switchCamera(deviceId);
    },
    [previewManager],
  );

  const switchMicrophoneDevice = useCallback(
    async (deviceId: string) => {
      await previewManager.switchMicrophone(deviceId);
    },
    [previewManager],
  );

  const exitPreview = useCallback(() => {
    previewManager.stopPreview();
  }, [previewManager]);

  const actions: PreviewActions = {
    enableCamera,
    disableCamera,
    enableMicrophone,
    disableMicrophone,
    switchCameraDevice,
    switchMicrophoneDevice,
    exitPreview,
  };

  const state = {
    isCameraEnabled,
    isMicrophoneEnabled,
    localTracks,
    activeDeviceMap,
  };

  return (
    <PreviewContext.Provider value={{ state, actions }}>
      {children}
    </PreviewContext.Provider>
  );
}

export default PreviewProvider;

// Helper function for device selection
function getDefaultDevice(
  devices: MediaDeviceInfo[],
  preferredDeviceId?: string,
): string | undefined {
  const preferredDevice = devices.find(
    (device) => device.deviceId === preferredDeviceId,
  );
  return preferredDevice?.deviceId || devices[0]?.deviceId;
}
