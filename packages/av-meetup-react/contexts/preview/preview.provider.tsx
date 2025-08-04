"use client";

import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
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
  const previewManager = useRef(PreviewManager.shared);
  const { getValue, setValue } = useBrowserStorage<AVStorageMap>("session");
  const [sessionState, setSessionState] = useState<
    AVStorageMap["session-state"] | null
  >(null);

  useEffect(() => {
    const storedState = getValue("session-state");
    if (storedState) {
      setSessionState(storedState);
    }
  }, [getValue]);

  useEffect(() => {
    if (sessionState) {
      previewManager.current.cameraEnabled.next(
        sessionState.isCameraEnabled ?? true,
      );
      previewManager.current.microphoneEnabled.next(
        sessionState.isMicrophoneEnabled ?? true,
      );

      previewManager.current.backgroundType.next(
        sessionState.backgroundType ?? "none",
      );

      previewManager.current.virtualBackgroundUrl.next(
        sessionState.virtualBackgroundUrl ?? "",
      );

      previewManager.current.blurLevel.next(sessionState.blurLevel ?? "none");
    }
  }, [sessionState]);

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

  const mediaDevice = useBehaviorSubject(
    previewManager.current.activeDeviceMap,
  );

  const virtualBackgroundUrl = useBehaviorSubject(
    previewManager.current.virtualBackgroundUrl,
  );

  const blurLevel = useBehaviorSubject(previewManager.current.blurLevel);

  useEffect(() => {
    const settings: AVSessionRoomState = {
      isMicrophoneEnabled: previewManager.current.microphoneEnabled.value,
      isCameraEnabled: previewManager.current.cameraEnabled.value,
      backgroundType,
      blurLevel,
      virtualBackgroundUrl: virtualBackgroundUrl ?? "none",
      defaultMicrophone: mediaDevice.microphone,
      defaultCamera: mediaDevice.camera,
      defaultSpeaker: mediaDevice.speaker,
    };
    setValue("session-state", settings);
    console.log("session state updated", settings);
  }, [
    backgroundType,
    isMicrophoneEnabled,
    isCameraEnabled,
    mediaDevice,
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

    const previewManagerRef = previewManager.current;
    meetupActions.pause();
    previewManagerRef.startPreview();

    return () => {
      previewManagerRef.stopPreview();
    };
  }, [meetupActions]);

  const enableCamera = useCallback(async () => {
    await previewManager.current.setCameraEnabled(true);
  }, []);

  const updateBlurLevel = useCallback(
    async (value?: null | "light" | "medium" | "strong") => {
      await previewManager.current.updateBlurLevel(value);
    },
    [],
  );

  const updateVirtualBackgroundUrl = useCallback(async (url: string) => {
    await previewManager.current.updateVirtualBackgroundUrl(url);
  }, []);

  const removeFilters = useCallback(async () => {
    await previewManager.current.removeFilters();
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
    removeFilters,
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
