'use client';

import { PropsWithChildren, useCallback, useState } from 'react';
import {
  CreateLocalTracksOptions,
  LocalTrack,
  Room,
  Track,
} from 'livekit-client';
import { BrowserStorage } from "@av-meetup-core/utility";
import { AVSessionUpdateState, AVStorageMap, PreviewActions } from "@av-meetup-react/types";
import PreviewContext from "@av-meetup-react/contexts/preview/preview.context";

interface ActiveDeviceMap {
  microphone: string | undefined;
  camera: string | undefined;
  speaker: string | undefined;
}

function PreviewProvider({ children }: PropsWithChildren) {
  const [room, setRoom] = useState<Room | undefined>(undefined);
  const [isCameraEnabled, setIsCameraEnabled] = useState<boolean>(false);
  const [isMicrophoneEnabled, setIsMicrophoneEnabled] =
    useState<boolean>(false);
  const [localTracks, setLocalTracks] = useState<LocalTrack[]>([]);

  const [activeDeviceMap, setActiveDeviceMap] = useState<ActiveDeviceMap>({
    camera: undefined,
    microphone: undefined,
    speaker: undefined,
  });

  const updateSessionState = useCallback(

    ({
       isCameraEnabled: newCameraState,
       isMicrophoneEnabled: newMicrophoneState,
       defaultCamera,
       defaultMicrophone,
       defaultSpeaker,
     }: AVSessionUpdateState) => {
      const storage = new BrowserStorage<AVStorageMap>(sessionStorage);

      storage.setItem('session-state', {
        isCameraEnabled: newCameraState ?? isCameraEnabled,
        isMicrophoneEnabled: newMicrophoneState ?? isMicrophoneEnabled,
        defaultCamera: defaultCamera ?? activeDeviceMap.camera,
        defaultMicrophone: defaultMicrophone ?? activeDeviceMap.microphone,
        defaultSpeaker: defaultSpeaker ?? activeDeviceMap.speaker,
      });
    },
    [isCameraEnabled, isMicrophoneEnabled, activeDeviceMap.camera, activeDeviceMap.microphone, activeDeviceMap.speaker]
  );

  const enableCamera = useCallback(async () => {
    const { localTracks } = await setVideoTracks();
    const videoTrack = localTracks.find(
      (item) => item.kind === Track.Kind.Video
    );
    if (videoTrack) {
      await videoTrack.unmute();
      setIsCameraEnabled(!videoTrack.isMuted);
      updateSessionState({ isCameraEnabled: !videoTrack.isMuted });
    }
    console.log('🚀 ~ Camera enabled');
  }, [updateSessionState]);

  const disableCamera = useCallback(async () => {
    const videoTrack = localTracks.find(
      (item) => item.kind === Track.Kind.Video
    );
    if (videoTrack) {
      videoTrack.stop();
      setLocalTracks((prevTracks) =>
        prevTracks.filter((track) => track.kind !== Track.Kind.Video)
      );
      setIsCameraEnabled(false);
      updateSessionState({ isCameraEnabled: false });
    }
    console.log('🚀 ~ Camera disabled');
  }, [localTracks, updateSessionState]);

  const enableMicrophone = useCallback(async () => {
    const { localTracks } = await setAudioTracks();
    const audioTrack = localTracks.find(
      (item) => item.kind === Track.Kind.Audio
    );
    if (audioTrack) {
      await audioTrack.unmute();
      setIsMicrophoneEnabled(!audioTrack.isMuted);
      updateSessionState({ isMicrophoneEnabled: !audioTrack.isMuted });
    }
    console.log('🚀 ~ Microphone enabled');
  }, [updateSessionState]);

  const disableMicrophone = useCallback(async () => {
    const audioTrack = localTracks.find(
      (item) => item.kind === Track.Kind.Audio
    );
    if (audioTrack) {
      audioTrack.stop();
      setLocalTracks((prevTracks) =>
        prevTracks.filter((track) => track.kind !== Track.Kind.Audio)
      );
      setIsMicrophoneEnabled(false);
      updateSessionState({ isMicrophoneEnabled: false });
    }
    console.log('🚀 ~ Microphone disabled');
  }, [localTracks, updateSessionState]);

  const switchCameraDevice = useCallback(
    async (deviceId: string) => {
      const videoTrack = await getVideoTrackById(deviceId);
      if (videoTrack) {
        localTracks
          .filter((track) => track.kind === Track.Kind.Video)
          .forEach((oldTrack) => oldTrack.stop());

        setLocalTracks((prevTracks) => [
          ...prevTracks.filter((track) => track.kind !== Track.Kind.Video),
          videoTrack,
        ]);
        setActiveDeviceMap((prev) => ({ ...prev, camera: deviceId }));
        updateSessionState({ defaultCamera: deviceId });
      }
    },
    [localTracks, updateSessionState]
  );

  const switchMicrophoneDevice = useCallback(
    async (deviceId: string) => {
      const audioTrack = await getAudioTrackById(deviceId);
      if (audioTrack) {
        localTracks
          .filter((track) => track.kind === Track.Kind.Audio)
          .forEach((oldTrack) => oldTrack.stop());

        setLocalTracks((prevTracks) => [
          ...prevTracks.filter((track) => track.kind !== Track.Kind.Audio),
          audioTrack,
        ]);
        setActiveDeviceMap((prev) => ({ ...prev, microphone: deviceId }));
        updateSessionState({ defaultMicrophone: deviceId });
      }
    },
    [localTracks, updateSessionState]
  );

  const exitPreview = useCallback(() => {
    localTracks.forEach((track) => track.stop());
    setRoom(undefined);
    setIsCameraEnabled(false);
    setIsMicrophoneEnabled(false);
    setLocalTracks([]);
    setActiveDeviceMap({
      camera: undefined,
      microphone: undefined,
      speaker: undefined,
    });
  }, [localTracks]);

  const getVideoTrackById = async (
    deviceId: string
  ): Promise<LocalTrack | undefined> => {
    if (room) {
      const options: CreateLocalTracksOptions = {
        video: { deviceId: { exact: deviceId } },
      };
      const localTracks = await room.localParticipant.createTracks(options);
      return localTracks.find((item) => item.kind === Track.Kind.Video);
    }
    return undefined;
  };

  const getAudioTrackById = async (
    deviceId: string
  ): Promise<LocalTrack | undefined> => {
    if (room) {
      const options: CreateLocalTracksOptions = {
        audio: { deviceId: { exact: deviceId } },
      };
      const localTracks = await room.localParticipant.createTracks(options);
      return localTracks.find((item) => item.kind === Track.Kind.Audio);
    }
    return undefined;
  };

  const setVideoTracks = async (): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> => {
    const existingRoom = room ?? new Room({ stopLocalTrackOnUnpublish: true });
    const videoInputDevices = await Room.getLocalDevices('videoinput', true);
    const videoDevice = videoInputDevices[0];

    const options: CreateLocalTracksOptions = {
      video: videoDevice
        ? { deviceId: { exact: videoDevice.deviceId } }
        : false,
    };

    const newVideoTracks =
      await existingRoom.localParticipant.createTracks(options);
    const allLocalTracks = [...localTracks, ...newVideoTracks];
    setRoom(existingRoom);
    setLocalTracks(allLocalTracks);
    setIsCameraEnabled(true);
    setActiveDeviceMap((prev) => ({ ...prev, camera: videoDevice?.deviceId }));

    return { room: existingRoom, localTracks: allLocalTracks };
  };

  const setAudioTracks = useCallback(async (): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> => {
    const existingRoom = room ?? new Room({ stopLocalTrackOnUnpublish: true });
    const audioInputDevices = await Room.getLocalDevices('audioinput', true);
    const audioDevice = audioInputDevices[0];

    const options: CreateLocalTracksOptions = {
      audio: audioDevice
        ? { deviceId: { exact: audioDevice.deviceId } }
        : false,
    };

    const newAudioTracks =
      await existingRoom.localParticipant.createTracks(options);
    const allLocalTracks = [...localTracks, ...newAudioTracks];
    setRoom(existingRoom);
    setLocalTracks(allLocalTracks);
    setIsMicrophoneEnabled(true);
    setActiveDeviceMap((prev) => ({
      ...prev,
      microphone: audioDevice?.deviceId,
    }));

    return { room: existingRoom, localTracks: allLocalTracks };
  }, [localTracks]);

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
    room,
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
