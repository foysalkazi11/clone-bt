"use client";

import { PropsWithChildren, useCallback, useEffect, useRef } from "react";
import { PreviewManager } from "@av-meetup-core/utility";
import {
  AVStorageMap,
  PreviewActions,
  AVSessionRoomState,
  PreviewState,
} from "@av-meetup-react/types";
import PreviewContext from "@av-meetup-react/contexts/preview/preview.context";
import { useBehaviorSubject, useBrowserStorage } from "@av-meetup-react/hooks";
import { Track } from "livekit-client";
import { useMeetup } from "@av-meetup-react/contexts";

function PreviewProvider({ children }: PropsWithChildren) {
  const { actions: meetupActions } = useMeetup();
  const { setValue } = useBrowserStorage<AVStorageMap>("session");

  const previewManager = useRef(new PreviewManager());
  const localTracks = useBehaviorSubject(previewManager.current.tracks);
  const isCameraEnabled = useBehaviorSubject(
    previewManager.current.cameraEnabled,
  );
  const isMicrophoneEnabled = useBehaviorSubject(
    previewManager.current.microphoneEnabled,
  );
  const activeDeviceMap = useBehaviorSubject(
    previewManager.current.activeDeviceMap,
  );
  const microphoneLevel = useBehaviorSubject(
    previewManager.current.microphoneLevel,
  );

  const backgroundType = useBehaviorSubject(
    previewManager.current.backgroundType,
  );

  const virtualBackgroundUrl = useBehaviorSubject(
    previewManager.current.virtualBackgroundUrl,
  );

  const blurLevel = useBehaviorSubject(previewManager.current.blurLevel);

  useEffect(() => {
    const settings: AVSessionRoomState = {
      isMicrophoneEnabled,
      isCameraEnabled,
      backgroundType,
      blurLevel,
      virtualBackgroundUrl: virtualBackgroundUrl ?? "none",
    };
    setValue("session-state", settings);
    console.log("[PreviewProvider] Updated session state:", settings);
  }, [
    backgroundType,
    isMicrophoneEnabled,
    isCameraEnabled,
    blurLevel,
    virtualBackgroundUrl,
    setValue,
  ]);

  useEffect(() => {
    const audioTrack = localTracks.find(
      (item) => item.kind === Track.Kind.Audio,
    );
    if (audioTrack) {
      const stopMonitor = previewManager.current.monitorAudioTrack(audioTrack);
      return () => {
        stopMonitor();
      };
    }
    return () => {};
  }, [localTracks]);

  useEffect(() => {
    console.log("start preview triggered");
    meetupActions.pause();
    previewManager.current.startPreview();
    return () => {
      previewManager.current.stopPreview();
    };
  }, [meetupActions]);

  const enableCamera = useCallback(async () => {
    await previewManager.current.setCameraEnabled(true);
  }, []);

  const updateBackgroundType = useCallback(
    async (value?: "none" | "blur" | "virtual") => {
      await previewManager.current.updateBackgroundType(value);
    },
    [],
  );

  const updateBlurLevel = useCallback(
    async (value?: null | "light" | "medium" | "strong") => {
      await previewManager.current.updateBlurLevel(value);
    },
    [],
  );

  const updateVirtualBackgroundUrl = useCallback(async (url: string) => {
    await previewManager.current.updateVirtualBackgroundUrl(url);
  }, []);

  const disableCamera = useCallback(async () => {
    await previewManager.current.setCameraEnabled(false);
  }, []);

  const enableMicrophone = useCallback(async () => {
    await previewManager.current.setMicrophoneEnabled(true);
  }, []);

  const disableMicrophone = useCallback(async () => {
    await previewManager.current.setMicrophoneEnabled(false);
  }, []);

  const switchCameraDevice = useCallback(async (deviceId: string) => {
    await previewManager.current.switchCamera(deviceId);
  }, []);

  const switchMicrophoneDevice = useCallback(async (deviceId: string) => {
    await previewManager.current.switchMicrophone(deviceId);
  }, []);

  const switchSpeakerDevice = useCallback(async (deviceId: string) => {
    await previewManager.current.switchSpeaker(deviceId);
  }, []);

  const exitPreview = useCallback(async () => {
    console.log("exit invoked");
    await previewManager.current.stopPreview();
  }, []);

  const actions: PreviewActions = {
    enableCamera,
    disableCamera,
    enableMicrophone,
    disableMicrophone,
    switchCameraDevice,
    switchMicrophoneDevice,
    switchSpeakerDevice,
    exitPreview,
    updateBackgroundType,
    updateBlurLevel,
    updateVirtualBackgroundUrl,
  };

  const state: PreviewState = {
    isCameraEnabled,
    isMicrophoneEnabled,
    localTracks,
    activeDeviceMap,
    microphoneLevel,
    backgroundType,
    blurLevel,
    virtualBackgroundUrl,
  };

  return (
    <PreviewContext.Provider value={{ state, actions }}>
      {children}
    </PreviewContext.Provider>
  );
}

export default PreviewProvider;
