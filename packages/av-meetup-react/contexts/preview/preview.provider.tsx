"use client";

import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { PreviewManager } from "@av-meetup-core/utility";
import {
  AVStorageMap,
  PreviewActions,
  PreviewBackgroundType,
  PreviewBlurLevel,
  PreviewSettings,
  PreviewState,
} from "@av-meetup-react/types";
import PreviewContext from "@av-meetup-react/contexts/preview/preview.context";
import { useBehaviorSubject, useBrowserStorage } from "@av-meetup-react/hooks";
import { LocalVideoTrack, Track } from "livekit-client";
import { useMeetup } from "@av-meetup-react/contexts";
import {
  BackgroundBlur,
  BackgroundOptions,
  ProcessorWrapper,
  VirtualBackground,
  supportsBackgroundProcessors,
} from "@livekit/track-processors";

function PreviewProvider({ children }: PropsWithChildren) {
  const { actions: meetupActions } = useMeetup();
  const { getValue, setValue } = useBrowserStorage<AVStorageMap>("session");
  const STORAGE_KEY: keyof AVStorageMap = "preview-settings";
  const [backgroundType, setBackgroundType] =
    useState<PreviewBackgroundType>("none");
  const [blurLevel, setBlurLevel] = useState<PreviewBlurLevel>(null);
  const [virtualBackgroundUrl, setVirtualBackgroundUrl] = useState<
    string | null
  >(null);

  useEffect(() => {
    const stored = getValue(STORAGE_KEY);
    console.log("[PreviewProvider] Stored value:", stored);
    if (stored) {
      const parsed = typeof stored === "string" ? JSON.parse(stored) : stored;
      setBackgroundType(parsed.backgroundType ?? "none");
      setBlurLevel(parsed.blurLevel !== "none" ? parsed.blurLevel : null);
      setVirtualBackgroundUrl(
        parsed.virtualBackgroundUrl !== "none"
          ? parsed.virtualBackgroundUrl
          : null,
      );
    }
  }, [getValue, setBackgroundType, setBlurLevel, setVirtualBackgroundUrl]);

  useEffect(() => {
    const settings: PreviewSettings = {
      backgroundType,
      blurLevel,
      virtualBackgroundUrl: virtualBackgroundUrl ?? "none",
    };
    setValue(STORAGE_KEY, settings);
  }, [backgroundType, blurLevel, virtualBackgroundUrl, setValue]);

  const blurRadiusMap = useMemo(
    () => ({
      none: 0,
      light: 8,
      medium: 15,
      strong: 22,
    }),
    [],
  );

  const applyVirtualBackgroundProcessor = useCallback(
    async (url: string): Promise<ProcessorWrapper<BackgroundOptions>> => {
      console.log(
        `[PreviewProvider] Creating virtual background processor with URL: ${url}`,
      );
      return VirtualBackground(url);
    },
    [],
  );

  const applyBlurProcessor = useCallback(
    async (
      level: PreviewBlurLevel,
    ): Promise<ProcessorWrapper<BackgroundOptions> | null> => {
      if (level === null) {
        console.log("[PreviewProvider] No blur level set, skipping processor.");
        return null;
      }

      const radius = blurRadiusMap[level];
      console.log(
        `[PreviewProvider] Creating blur processor with radius: ${radius}`,
      );

      return BackgroundBlur(radius);
    },
    [blurRadiusMap],
  );

  const applyProcessorToTrack = useCallback(
    async (
      track: LocalVideoTrack,
      type: PreviewBackgroundType = backgroundType,
      level: PreviewBlurLevel = blurLevel,
      url: string | null = virtualBackgroundUrl,
    ): Promise<void> => {
      if (!supportsBackgroundProcessors) return;

      let processor: ProcessorWrapper<BackgroundOptions> | null = null;

      if (type === "blur" && level) {
        const radius = blurRadiusMap[level];
        processor = BackgroundBlur(radius);
      } else if (type === "virtual" && url) {
        processor = VirtualBackground(url);
      }

      await track.stopProcessor();
      if (processor) {
        await track.setProcessor(processor);
      }
    },
    [backgroundType, blurRadiusMap, blurLevel, virtualBackgroundUrl],
  );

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
    const cameraTrack = localTracks.find(
      (t): t is LocalVideoTrack => t.kind === Track.Kind.Video,
    );

    if (!cameraTrack) return;

    // Track background change: blur or virtual
    let shouldApplyProcessor = false;

    if (
      backgroundType !== "none" ||
      blurLevel !== null ||
      virtualBackgroundUrl !== null
    ) {
      shouldApplyProcessor = true;
    }

    if (!shouldApplyProcessor) return;

    const apply = async () => {
      try {
        await applyProcessorToTrack(
          cameraTrack,
          backgroundType,
          blurLevel ?? undefined,
          virtualBackgroundUrl ?? undefined,
        );
      } catch (err) {
        console.error("[PreviewProvider] Failed to apply processor:", err);
      }
    };

    apply();
  }, [
    localTracks,
    backgroundType,
    blurLevel,
    virtualBackgroundUrl,
    applyProcessorToTrack,
  ]);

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
    applyBlurProcessor,
    applyVirtualBackgroundProcessor,
    setBackgroundType,
    setBlurLevel,
    setVirtualBackgroundUrl,
    applyProcessorToTrack,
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
