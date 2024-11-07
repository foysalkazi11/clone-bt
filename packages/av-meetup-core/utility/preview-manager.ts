"use client";

import {
  LocalTrack,
  Track,
  Room,
  CreateLocalTracksOptions,
} from "livekit-client";
import { BehaviorSubject } from "rxjs";
import { BrowserStorage } from "@av-meetup-core/utility/browser-storage";
import { AVStorageMap } from "@av-meetup-react/types";
import { ActiveDeviceMap } from "@av-meetup-core/types";
import { v4 as uuidV4 } from "uuid";

export class PreviewManager {
  private readonly id = uuidV4();
  private readonly room: Room;
  private readonly storage: BrowserStorage<AVStorageMap>;
  private state: "none" | "started" | "stopped" = "none";
  tracks: BehaviorSubject<LocalTrack<Track.Kind>[]>;
  cameraEnabled: BehaviorSubject<boolean>;
  microphoneEnabled: BehaviorSubject<boolean>;
  activeDeviceMap: BehaviorSubject<ActiveDeviceMap>;
  microphoneLevel: BehaviorSubject<number>;

  constructor() {
    this.storage = new BrowserStorage<AVStorageMap>(localStorage);
    this.room = new Room({ stopLocalTrackOnUnpublish: true });
    this.tracks = new BehaviorSubject<LocalTrack<Track.Kind>[]>([]);
    this.cameraEnabled = new BehaviorSubject<boolean>(true);
    this.microphoneEnabled = new BehaviorSubject<boolean>(true);
    this.activeDeviceMap = new BehaviorSubject<ActiveDeviceMap>({});
    this.microphoneLevel = new BehaviorSubject(0);
    this.updateStateFromStorage();
  }

  private updateStateFromStorage() {
    const sessionState = this.storage.getItem("session-state");
    if (sessionState) {
      this.cameraEnabled.next(sessionState.isCameraEnabled ?? true);
      this.microphoneEnabled.next(sessionState.isMicrophoneEnabled ?? true);
      this.activeDeviceMap.next({
        camera: sessionState.defaultCamera,
        microphone: sessionState.defaultMicrophone,
        speaker: sessionState.defaultSpeaker,
      });
    }
  }

  private updateStateToStorage() {
    const cameraEnabled = this.cameraEnabled.value;
    const microphoneEnabled = this.microphoneEnabled.value;
    const activeDeviceMap = this.activeDeviceMap.value;
    const defaultCamera = activeDeviceMap.camera;
    const defaultMicrophone = activeDeviceMap.microphone;
    const defaultSpeaker = activeDeviceMap.speaker;
    this.storage.setItem("session-state", {
      isCameraEnabled: cameraEnabled,
      isMicrophoneEnabled: microphoneEnabled,
      defaultCamera,
      defaultMicrophone,
      defaultSpeaker,
    });
  }

  private async getDevices() {
    const audioInput = await Room.getLocalDevices("audioinput", false);
    const audioOutput = await Room.getLocalDevices("audiooutput", false);
    const videoInput = await Room.getLocalDevices("videoinput", false);

    return {
      audioInput,
      audioOutput,
      videoInput,
    };
  }

  private async getDefaultTracksOptions(): Promise<CreateLocalTracksOptions> {
    const options: CreateLocalTracksOptions = {};
    const sessionState = this.storage.getItem("session-state");
    const devices = await this.getDevices();
    const activeDeviceMap = this.activeDeviceMap.value;
    let defaultCamera = sessionState?.defaultCamera;
    let defaultMicrophone = sessionState?.defaultMicrophone;
    let cameraEnabled = sessionState?.isCameraEnabled ?? true;
    let microphoneEnabled = sessionState?.isMicrophoneEnabled ?? true;
    if (sessionState) {
      const defaultCameraInput = devices.videoInput.find(
        (item) => item.deviceId === sessionState.defaultCamera,
      );

      const defaultMicrophoneInput = devices.videoInput.find(
        (item) => item.deviceId === sessionState.defaultMicrophone,
      );

      if (cameraEnabled) {
        if (defaultCameraInput) {
          defaultCamera = defaultCameraInput.deviceId;
        } else {
          defaultCamera = devices.videoInput.length
            ? devices.videoInput[0].deviceId
            : undefined;
          if (!defaultCamera) {
            cameraEnabled = false;
          }
        }
      }

      if (microphoneEnabled) {
        if (defaultMicrophoneInput) {
          defaultMicrophone = defaultMicrophoneInput.deviceId;
        } else {
          defaultMicrophone = devices.audioInput.length
            ? devices.audioInput[0].deviceId
            : undefined;
          if (!defaultMicrophone) {
            microphoneEnabled = false;
          }
        }
      }
    } else {
      defaultCamera = devices.videoInput.length
        ? devices.videoInput[0].deviceId
        : undefined;
      if (!defaultCamera) {
        cameraEnabled = true;
      }
      defaultMicrophone = devices.audioInput.length
        ? devices.audioInput[0].deviceId
        : undefined;
      if (!defaultMicrophone) {
        microphoneEnabled = true;
      }
    }

    if (cameraEnabled && defaultCamera) {
      activeDeviceMap.camera = defaultCamera;
      this.cameraEnabled.next(cameraEnabled);
      options.video = { deviceId: { exact: defaultCamera } };
    }

    if (microphoneEnabled && defaultMicrophone) {
      activeDeviceMap.microphone = defaultMicrophone;
      this.microphoneEnabled.next(microphoneEnabled);
      options.audio = { deviceId: { exact: defaultMicrophone } };
    }

    this.activeDeviceMap.next(activeDeviceMap);
    return options;
  }

  async startPreview() {
    return navigator.locks.request("start-preview", async () => {
      if (this.state === "started") {
        return;
      }
      this.state = "started";
      this.updateStateFromStorage();
      const tracksOptions = await this.getDefaultTracksOptions();
      console.log(
        `[${this.id}] -- startPreview => tracksOptions => `,
        tracksOptions,
      );

      const tracks =
        await this.room.localParticipant.createTracks(tracksOptions);
      console.log(`[${this.id}] -- startPreview => tracks => `, tracks);

      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }

  monitorAudioTrack(track: LocalTrack<Track.Kind>) {
    if (!(track && track.mediaStream)) {
      return () => {};
    }

    const audioContext = new window.AudioContext();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(track.mediaStream);
    source.connect(analyser);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const updateLevel = () => {
      analyser.getByteFrequencyData(dataArray);
      const average =
        dataArray.reduce((acc, value) => acc + value, 0) / bufferLength;
      const level = average / 256; // Normalize the level to a range of 0-1
      this.microphoneLevel.next(level);
      requestAnimationFrame(updateLevel);
    };

    updateLevel();

    return () => {
      source.disconnect();
      analyser.disconnect();
      audioContext.close();
    };
  }

  async stopPreview() {
    return navigator.locks.request("stop-preview", async () => {
      if (this.state === "stopped") {
        return;
      }
      this.state = "stopped";
      this.tracks.value.forEach((track) => {
        this.stopTrack(track);
      });
      this.tracks.next([]);
    });
  }

  private async stopTrack(track: LocalTrack<Track.Kind>) {
    return navigator.locks.request("stop-track", async () => {
      if (track) {
        track.stop();
      }
    });
  }

  async setCameraEnabled(enabled: boolean) {
    return navigator.locks.request("set-media-state", async () => {
      this.cameraEnabled.next(enabled);
      let tracks = this.tracks.value;
      let activeDeviceMap = this.activeDeviceMap.value;
      if (enabled) {
        const devices = await this.getDevices();
        const currentDevice = devices.videoInput.find(
          (item) => item.deviceId === activeDeviceMap.camera,
        );
        if (currentDevice) {
          activeDeviceMap.camera = currentDevice.deviceId;
          const newTracks = await this.room.localParticipant.createTracks({
            video: { deviceId: { exact: currentDevice.deviceId } },
          });
          tracks = [...tracks, ...newTracks];
        } else {
          const firstDevice = devices.videoInput.length
            ? devices.videoInput[0]
            : undefined;
          if (firstDevice) {
            activeDeviceMap.camera = firstDevice.deviceId;
            const newTracks = await this.room.localParticipant.createTracks({
              video: { deviceId: { exact: firstDevice.deviceId } },
            });
            tracks = [...tracks, ...newTracks];
          } else {
            this.cameraEnabled.next(false);
          }
        }
      } else {
        const videoTrack = tracks.find(
          (item) => item.kind === Track.Kind.Video,
        );
        if (videoTrack) {
          tracks = tracks.filter((track) => track === videoTrack);
          await this.stopTrack(videoTrack);
        }
      }
      this.activeDeviceMap.next(activeDeviceMap);
      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }

  async setMicrophoneEnabled(enabled: boolean) {
    return navigator.locks.request("set-media-state", async () => {
      this.microphoneEnabled.next(enabled);
      let tracks = this.tracks.value;
      let activeDeviceMap = this.activeDeviceMap.value;
      if (enabled) {
        const devices = await this.getDevices();
        const currentDevice = devices.audioInput.find(
          (item) => item.deviceId === activeDeviceMap.microphone,
        );
        if (currentDevice) {
          activeDeviceMap.microphone = currentDevice.deviceId;
          const newTracks = await this.room.localParticipant.createTracks({
            audio: { deviceId: { exact: currentDevice.deviceId } },
          });
          tracks = [...tracks, ...newTracks];
        } else {
          const firstDevice = devices.audioInput.length
            ? devices.audioInput[0]
            : undefined;
          if (firstDevice) {
            activeDeviceMap.microphone = firstDevice.deviceId;
            const newTracks = await this.room.localParticipant.createTracks({
              audio: { deviceId: { exact: firstDevice.deviceId } },
            });
            tracks = [...tracks, ...newTracks];
          } else {
            this.microphoneEnabled.next(false);
          }
        }
      } else {
        const videoTrack = tracks.find(
          (item) => item.kind === Track.Kind.Audio,
        );
        if (videoTrack) {
          tracks = tracks.filter((track) => track === videoTrack);
          await this.stopTrack(videoTrack);
        }
      }
      this.activeDeviceMap.next(activeDeviceMap);
      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }

  async switchCamera(deviceId: string) {
    return navigator.locks.request("set-media-state", async () => {
      if (!deviceId) return;
      let tracks = this.tracks.value;
      let activeDeviceMap = this.activeDeviceMap.value;
      const devices = await this.getDevices();
      const currentDevice = devices.videoInput.find(
        (item) => item.deviceId === deviceId,
      );
      if (currentDevice) {
        activeDeviceMap.camera = currentDevice.deviceId;
        const oldTrack = tracks.find((item) => item.kind === Track.Kind.Video);
        if (oldTrack) {
          tracks = tracks.filter((track) => track === oldTrack);
          await this.stopTrack(oldTrack);
        }
        const newTracks = await this.room.localParticipant.createTracks({
          video: { deviceId: { exact: currentDevice.deviceId } },
        });
        tracks = [...tracks, ...newTracks];
      }

      this.activeDeviceMap.next(activeDeviceMap);
      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }

  async switchMicrophone(deviceId: string) {
    return navigator.locks.request("set-media-state", async () => {
      if (!deviceId) return;
      let tracks = this.tracks.value;
      let activeDeviceMap = this.activeDeviceMap.value;
      const devices = await this.getDevices();
      const currentDevice = devices.audioInput.find(
        (item) => item.deviceId === deviceId,
      );
      if (currentDevice) {
        activeDeviceMap.microphone = currentDevice.deviceId;
        const oldTrack = tracks.find((item) => item.kind === Track.Kind.Audio);
        if (oldTrack) {
          tracks = tracks.filter((track) => track === oldTrack);
          await this.stopTrack(oldTrack);
        }
        const newTracks = await this.room.localParticipant.createTracks({
          audio: { deviceId: { exact: currentDevice.deviceId } },
        });
        tracks = [...tracks, ...newTracks];
      }

      this.activeDeviceMap.next(activeDeviceMap);
      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }

  async switchSpeaker(deviceId: string) {
    return navigator.locks.request("set-media-state", async () => {
      console.log("got this device Id", deviceId);
      if (!deviceId) return;
      let tracks = this.tracks.value;
      let activeDeviceMap = this.activeDeviceMap.value;

      console.log("active device map => ", activeDeviceMap);
      const devices = await this.getDevices();
      console.log("devices => ", devices);

      const currentDevice = devices.audioOutput.find(
        (item) => item.deviceId === deviceId,
      );
      console.log("current device => ", currentDevice);

      if (currentDevice) {
        activeDeviceMap.speaker = currentDevice.deviceId;
      }

      this.activeDeviceMap.next(activeDeviceMap);
      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }
}
