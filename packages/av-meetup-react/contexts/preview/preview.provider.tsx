"use client";

import {
  PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { PreviewManager } from "@av-meetup-core/utility";
import { PreviewActions, PreviewState } from "@av-meetup-react/types";
import PreviewContext from "@av-meetup-react/contexts/preview/preview.context";
import { useBehaviorSubject } from "@av-meetup-react/hooks";
import { Track } from "livekit-client";

function PreviewProvider({ children }: PropsWithChildren) {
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
  const audioRef = useRef<HTMLAudioElement>(null);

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
    previewManager.current.startPreview();
    return () => {
      previewManager.current.stopPreview();
    };
  }, []);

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

  const exitPreview = useCallback(() => {
    previewManager.current.stopPreview();
  }, []);

  const checkSpeaker = useCallback(() => {
    if (audioRef.current) {
      const currentSpeaker =
        previewManager.current.activeDeviceMap.value.speaker;
      console.log("checking current speaker", currentSpeaker);
      if (currentSpeaker) {
        audioRef.current
          .setSinkId(currentSpeaker)
          .then(() => {
            if (audioRef.current)
              audioRef.current
                .play()
                .then(() => {
                  console.log("Speaker test passed!");
                })
                .catch((err) => {
                  console.error("Speaker test failed:", err);
                });
          })
          .catch((err) => {
            console.error("Failed to switch audio output device:", err);
          });
      } else {
        audioRef.current
          .play()
          .then(() => {
            console.log("Speaker test passed!");
          })
          .catch((err) => {
            console.error("Speaker test failed: ", err);
          });
      }
    }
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
    checkSpeaker,
  };

  const state: PreviewState = {
    isCameraEnabled,
    isMicrophoneEnabled,
    localTracks,
    activeDeviceMap,
    microphoneLevel,
  };

  return (
    <PreviewContext.Provider value={{ state, actions }}>
      <audio
        ref={audioRef}
        style={{ display: "none" }}
        src="/check-speaker.mp3"
      />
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
