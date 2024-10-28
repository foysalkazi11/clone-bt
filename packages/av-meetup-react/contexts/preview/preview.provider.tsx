'use client';

import { Component, ReactNode } from 'react';
import {
  CreateLocalTracksOptions,
  LocalTrack,
  Room,
  Track,
} from 'livekit-client';
import { AVSessionUpdateState, AVStorageMap, PreviewActions, PreviewState } from "@av-meetup-react/types";
import { BrowserStorage } from "@av-meetup-core/utility";
import PreviewContext from "@av-meetup-react/contexts/preview/preview.context";

class PreviewProvider extends Component<{ children: ReactNode }, PreviewState> {
  actions: PreviewActions;
  private readonly storage = new BrowserStorage<AVStorageMap>(sessionStorage);
  constructor(props: { children: ReactNode }) {
    super(props);

    this.state = {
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

    this.actions = {
      getLocalTracks: this.getLocalTracks.bind(this),
      enableCamera: this.enableCamera.bind(this),
      disableCamera: this.disableCamera.bind(this),
      enableMicrophone: this.enableMicrophone.bind(this),
      disableMicrophone: this.disableMicrophone.bind(this),
      switchCameraDevice: this.switchCameraDevice.bind(this),
      switchMicrophoneDevice: this.switchMicrophoneDevice.bind(this),
      exitPreview: this.exitPreview.bind(this),
    };
  }

  updateSessionState({
    isCameraEnabled,
    isMicrophoneEnabled,
    defaultCamera,
    defaultMicrophone,
    defaultSpeaker,
  }: AVSessionUpdateState) {
    this.storage.setItem('session-state', {
      isCameraEnabled: isCameraEnabled ?? this.state.isCameraEnabled,
      isMicrophoneEnabled:
        isMicrophoneEnabled ?? this.state.isMicrophoneEnabled,
      defaultCamera: defaultCamera ?? this.state.activeDeviceMap.camera,
      defaultMicrophone:
        defaultMicrophone ?? this.state.activeDeviceMap.microphone,
      defaultSpeaker: defaultSpeaker ?? this.state.activeDeviceMap.speaker,
    });
  }

  get room() {
    return this.state.room;
  }

  async getLocalTracks(): Promise<LocalTrack[]> {
    const { localTracks } = await this.getRoomAndLocalTracks();
    return localTracks;
  }

  async getRoomAndLocalTracks(): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise<{ room: Room; localTracks: LocalTrack[] }>(
      async (resolve) => {
        if (this.state.room && this.state.localTracks.length) {
          resolve({
            room: this.state.room,
            localTracks: this.state.localTracks,
          });
          return;
        }
      }
    );
  }

  enableCamera = async () => {
    await this.setVideoTracks();
    const videoTrack = this.state.localTracks.find(
      (item) => item.kind === Track.Kind.Video
    );
    console.log('checking video track', videoTrack);
    if (videoTrack) {
      await videoTrack.unmute();
      this.setState((prevState) => ({
        ...prevState,
        isCameraEnabled: !videoTrack.isMuted,
      }));
      this.updateSessionState({ isCameraEnabled: !videoTrack.isMuted });
    }
    console.log('🚀 ~ Camera enabled');
  };

  disableCamera = async () => {
    const videoTrack = this.state.localTracks.find(
      (item) => item.kind === Track.Kind.Video
    );
    if (videoTrack) {
      videoTrack.stop();
      this.setState((prevState) => ({
        ...prevState,
        localTracks: prevState.localTracks.filter(
          (track) => track.kind !== Track.Kind.Video
        ),
        isCameraEnabled: false,
      }));
      this.updateSessionState({ isCameraEnabled: false });
    }
    console.log('🚀 ~ Camera disabled');
  };

  enableMicrophone = async () => {
    await this.setAudioTracks();
    const audioTrack = this.state.localTracks.find(
      (item) => item.kind === Track.Kind.Audio
    );
    if (audioTrack) {
      await audioTrack.unmute();
      this.setState((prevState) => ({
        ...prevState,
        isMicrophoneEnabled: !audioTrack.isMuted,
      }));
      this.updateSessionState({ isMicrophoneEnabled: !audioTrack.isMuted });

      console.log('🚀 ~ Microphone enabled');
    }
  };

  disableMicrophone = async () => {
    const audioTrack = this.state.localTracks.find(
      (item) => item.kind === Track.Kind.Audio
    );
    if (audioTrack) {
      audioTrack.stop();
      this.setState((prevState) => ({
        ...prevState,
        localTracks: prevState.localTracks.filter(
          (track) => track.kind !== Track.Kind.Audio
        ),
        isMicrophoneEnabled: false,
      }));
      this.updateSessionState({ isMicrophoneEnabled: false });

      console.log('🚀 ~ Microphone disabled');
    }
  };

  switchCameraDevice = async (deviceId: string) => {
    const videoTrack = await this.getVideoTrackById(deviceId);
    const localTracks = this.state.localTracks;
    const oldVideoTrack = localTracks.find(
      (item) => item.kind === Track.Kind.Video
    );

    if (videoTrack) {
      if (oldVideoTrack) {
        oldVideoTrack.stop();
      }

      this.setState((state) => {
        const localTracks = state.localTracks.filter(
          (item) => item.kind !== Track.Kind.Video
        );
        localTracks.push(videoTrack);

        return {
          ...state,
          localTracks: localTracks,
          activeDeviceMap: {
            ...state.activeDeviceMap,
            camera: deviceId,
          },
        };
      });
      this.updateSessionState({ defaultCamera: deviceId });
    }
  };

  switchMicrophoneDevice = async (deviceId: string) => {
    const audioTrack = await this.getAudioTrackById(deviceId);
    const localTracks = this.state.localTracks;
    const oldAudioTrack = localTracks.find(
      (item) => item.kind === Track.Kind.Audio
    );

    if (audioTrack) {
      if (oldAudioTrack) {
        oldAudioTrack.stop();
      }

      this.setState((state) => {
        const localTracks = state.localTracks.filter(
          (item) => item.kind !== Track.Kind.Audio
        );
        localTracks.push(audioTrack);

        return {
          ...state,
          localTracks: localTracks,
          activeDeviceMap: {
            ...state.activeDeviceMap,
            microphone: deviceId,
          },
        };
      });
      this.updateSessionState({ defaultMicrophone: deviceId });
    }
  };

  async exitPreview() {
    this.state.localTracks.forEach((track) => {
      track.stop();
    });
    this.setState((state) => ({
      ...state,
      localTracks: [],
      room: undefined,
      isMicrophoneEnabled: false,
      isCameraEnabled: false,
    }));
  }

  async getVideoTrackById(deviceId: string): Promise<LocalTrack | undefined> {
    if (this.room) {
      const options: CreateLocalTracksOptions = {
        video: { deviceId: { exact: deviceId } },
      };
      const localTracks =
        await this.room?.localParticipant.createTracks(options);
      return localTracks.find((item) => item.kind === Track.Kind.Video);
    }
    return undefined;
  }
  async getAudioTrackById(deviceId: string): Promise<LocalTrack | undefined> {
    if (this.room) {
      const options: CreateLocalTracksOptions = {
        audio: { deviceId: { exact: deviceId } },
      };
      const localTracks =
        await this.room?.localParticipant.createTracks(options);
      return localTracks.find((item) => item.kind === Track.Kind.Audio);
    }

    return undefined;
  }

  async setVideoTracks(): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise<{ room: Room; localTracks: LocalTrack[] }>(
      async (resolve) => {
        const { room: existingRoom, localTracks: existingLocalTracks } =
          this.state;

        if (existingRoom && existingLocalTracks.length) {
          const videoTrack = existingLocalTracks.find(
            (item) => item.kind === Track.Kind.Video
          );

          if (videoTrack) {
            resolve({
              room: existingRoom,
              localTracks: existingLocalTracks,
            });
            return;
          }
        }

        // Create a new room if not existing
        const room =
          existingRoom ?? new Room({ stopLocalTrackOnUnpublish: true });

        // Get video devices
        const videoInputDevices = await Room.getLocalDevices(
          'videoinput',
          true
        );
        const videoDevice = videoInputDevices.length
          ? videoInputDevices[0]
          : undefined;

        const options: CreateLocalTracksOptions = {
          video: videoDevice
            ? { deviceId: { exact: videoDevice.deviceId } }
            : false,
        };

        // Create new video track
        const newVideoTracks =
          await room.localParticipant.createTracks(options);
        const videoTrack = newVideoTracks.find(
          (item) => item.kind === Track.Kind.Video
        );
        const isCameraEnabled = videoTrack ? !videoTrack.isMuted : false;
        this.updateSessionState({
          isCameraEnabled: isCameraEnabled,
          defaultCamera: videoDevice?.deviceId,
        });

        const localTracks = [...existingLocalTracks, ...newVideoTracks];

        // Update state and resolve
        this.setState(
          (state) => ({
            ...state,
            room,
            localTracks,
            isCameraEnabled,
            activeDeviceMap: {
              ...state.activeDeviceMap,
              camera: videoDevice?.deviceId,
            },
          }),
          () => {
            resolve({
              room,
              localTracks,
            });
          }
        );
      }
    );
  }

  async setAudioTracks(): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise<{ room: Room; localTracks: LocalTrack[] }>(
      async (resolve) => {
        const { room: existingRoom, localTracks: existingLocalTracks } =
          this.state;

        // Check if room and audio track already exist
        if (existingRoom && existingLocalTracks.length) {
          const audioTrack = existingLocalTracks.find(
            (item) => item.kind === Track.Kind.Audio
          );

          // If audio track exists, resolve with existing values
          if (audioTrack) {
            resolve({
              room: existingRoom,
              localTracks: existingLocalTracks,
            });
            return;
          }
        }

        // Create a new room if not existing
        const room =
          existingRoom ?? new Room({ stopLocalTrackOnUnpublish: true });

        // Get audio devices
        const audioInputDevices = await Room.getLocalDevices(
          'audioinput',
          true
        );
        const audioDevice = audioInputDevices.length
          ? audioInputDevices[0]
          : undefined;

        const options: CreateLocalTracksOptions = {
          audio: audioDevice
            ? { deviceId: { exact: audioDevice.deviceId } }
            : false,
        };

        const newAudioTracks =
          await room.localParticipant.createTracks(options);
        const audioTrack = newAudioTracks.find(
          (item) => item.kind === Track.Kind.Audio
        );
        const isMicrophoneEnabled = audioTrack ? !audioTrack.isMuted : false;
        this.updateSessionState({
          isMicrophoneEnabled: isMicrophoneEnabled,
          defaultMicrophone: audioDevice?.deviceId,
        });

        const localTracks = [...existingLocalTracks, ...newAudioTracks];

        this.setState(
          (state) => ({
            ...state,
            room,
            localTracks,
            isMicrophoneEnabled,
            activeDeviceMap: {
              ...state.activeDeviceMap,
              microphone: audioDevice?.deviceId,
            },
          }),
          () => {
            resolve({
              room,
              localTracks,
            });
          }
        );
      }
    );
  }

  render() {
    return (
      <PreviewContext.Provider
        value={{ state: this.state, actions: this.actions }}
      >
        {this.props.children}
      </PreviewContext.Provider>
    );
  }
}

export default PreviewProvider;
