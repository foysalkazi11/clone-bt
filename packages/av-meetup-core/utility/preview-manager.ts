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
  readonly id = uuidV4();
  private readonly room = new Room({ stopLocalTrackOnUnpublish: true });
  private readonly storage = new BrowserStorage<AVStorageMap>(sessionStorage);
  private readonly lockKey = "preview-operations-lock";

  tracks = new BehaviorSubject<LocalTrack<Track.Kind>[]>([]);
  cameraEnabled = new BehaviorSubject<boolean>(true);
  microphoneEnabled = new BehaviorSubject<boolean>(true);
  activeDeviceMap = new BehaviorSubject<ActiveDeviceMap>({});
  microphoneLevel = new BehaviorSubject<number>(0);

  constructor() {
    this.updateStateFromStorage();
  }

  private updateStateFromStorage() {
    const sessionState = this.storage.getItem("session-state");
    if (sessionState) {
      this.cameraEnabled.next(true);
      this.microphoneEnabled.next(true);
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
    const audioInput = await Room.getLocalDevices("audioinput");
    const videoInput = await Room.getLocalDevices("videoinput");
    const audioOutput = await Room.getLocalDevices("audiooutput");
    return { audioInput, videoInput, audioOutput };
  }

  private async createTracks(): Promise<CreateLocalTracksOptions> {
    // const devices = await this.getDevices();
    const activeDeviceMap = this.activeDeviceMap.value;

    const mediaDevices = await navigator.mediaDevices.enumerateDevices();
    const audio = mediaDevices.filter((device) => device.kind === "audioinput");
    const video = mediaDevices.filter((device) => device.kind === "videoinput");
    const videoDevice = video[0];
    const audioDevice = audio[0];

    this.activeDeviceMap.next({
      ...activeDeviceMap,
      camera: videoDevice.deviceId,
      microphone: audioDevice.deviceId,
    });

    if (videoDevice.deviceId === "" && audioDevice.deviceId === "") {
      console.log("returning as both are off");
      return {
        video: undefined,
        audio: undefined,
      };
    }

    if (videoDevice.deviceId !== "" && audioDevice.deviceId === "") {
      const defaultCamera = activeDeviceMap.camera || video[0]?.deviceId;
      console.log("only video device available");

      return {
        video: defaultCamera
          ? { deviceId: { exact: defaultCamera } }
          : undefined,
      };
    }

    if (videoDevice.deviceId === "" && audioDevice.deviceId !== "") {
      const defaultMicrophone =
        activeDeviceMap.microphone || audio[0]?.deviceId;
      console.log("only audio device available");

      return {
        audio: defaultMicrophone
          ? { deviceId: { exact: defaultMicrophone } }
          : undefined,
      };
    }

    console.log("both are available");

    const defaultCamera = activeDeviceMap.camera || video[0]?.deviceId;
    const defaultMicrophone = activeDeviceMap.microphone || audio[0]?.deviceId;

    return {
      video: videoDevice.deviceId
        ? { deviceId: { exact: defaultCamera } }
        : undefined,
      audio: defaultMicrophone
        ? { deviceId: { exact: defaultMicrophone } }
        : undefined,
    };
  }

  async startPreview() {
    return navigator.locks.request(this.lockKey, async () => {
      const tracksOptions = await this.createTracks();
      console.log("checking track options", tracksOptions);

      if (tracksOptions) {
        const tracks =
          await this.room.localParticipant.createTracks(tracksOptions);
        console.log("checking tracks", tracksOptions);

        this.tracks.next(tracks);
        this.updateStateToStorage();
      }
    });
  }

  async setMicrophoneEnabled(enabled: boolean) {
    return navigator.locks.request(this.lockKey, async () => {
      this.microphoneEnabled.next(enabled);
      let tracks = this.tracks.value;
      if (enabled) {
        const options: CreateLocalTracksOptions = { audio: true }; // Use default microphone if enabled
        const newTracks =
          await this.room.localParticipant.createTracks(options);
        tracks = [...tracks, ...newTracks];
      } else {
        // Find and stop all audio tracks to release the device
        tracks.forEach((track) => {
          if (track.kind === Track.Kind.Audio) {
            this.stopTrack(track);
          }
        });
        tracks = tracks.filter((track) => track.kind !== Track.Kind.Audio);
      }
      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }

  async setCameraEnabled(enabled: boolean) {
    return navigator.locks.request(this.lockKey, async () => {
      this.cameraEnabled.next(enabled);
      let tracks = this.tracks.value;
      if (enabled) {
        const options: CreateLocalTracksOptions = { video: true }; // Use default camera if enabled
        const newTracks =
          await this.room.localParticipant.createTracks(options);
        tracks = [...tracks, ...newTracks];
      } else {
        // Find and stop all video tracks to release the device
        tracks.forEach((track) => {
          if (track.kind === Track.Kind.Video) {
            this.stopTrack(track);
          }
        });
        tracks = tracks.filter((track) => track.kind !== Track.Kind.Video);
      }
      this.tracks.next(tracks);
      this.updateStateToStorage();
    });
  }

  // Switches the camera to the provided device ID
  async switchCamera(deviceId: string) {
    return navigator.locks.request(this.lockKey, async () => {
      if (!deviceId) return;
      const videoTrack = this.tracks.value.find(
        (track) => track.kind === Track.Kind.Video,
      );
      if (videoTrack) {
        await this.stopTrack(videoTrack);

        this.tracks.next(
          this.tracks.value.filter((track) => track !== videoTrack),
        );
      }
      const newTrack = await this.room.localParticipant.createTracks({
        video: { deviceId: { exact: deviceId } },
      });
      this.tracks.next([...this.tracks.value, ...newTrack]);
      this.activeDeviceMap.next({
        ...this.activeDeviceMap.value,
        camera: deviceId,
      });
      this.updateStateToStorage();
    });
  }

  // Switches the microphone to the provided device ID
  async switchMicrophone(deviceId: string) {
    return navigator.locks.request(this.lockKey, async () => {
      if (!deviceId) return;
      const audioTrack = this.tracks.value.find(
        (track) => track.kind === Track.Kind.Audio,
      );
      if (audioTrack) {
        await this.stopTrack(audioTrack);
        this.tracks.next(
          this.tracks.value.filter((track) => track !== audioTrack),
        );
      }
      const newTrack = await this.room.localParticipant.createTracks({
        audio: { deviceId: { exact: deviceId } },
      });
      this.tracks.next([...this.tracks.value, ...newTrack]);
      this.activeDeviceMap.next({
        ...this.activeDeviceMap.value,
        microphone: deviceId,
      });
      this.updateStateToStorage();
    });
  }

  // Switches the speaker to the provided device ID
  async switchSpeaker(deviceId: string) {
    return navigator.locks.request(this.lockKey, async () => {
      if (!deviceId) return;
      const devices = await this.getDevices();
      const currentDevice = devices.audioOutput.find(
        (item) => item.deviceId === deviceId,
      );
      if (currentDevice) {
        this.activeDeviceMap.next({
          ...this.activeDeviceMap.value,
          speaker: deviceId,
        });
      }
      this.updateStateToStorage();
    });
  }

  // Monitors the microphone level and updates the UI
  monitorAudioTrack(track: LocalTrack<Track.Kind>) {
    if (!(track && track.mediaStream)) return () => {};

    const audioContext = new window.AudioContext();
    const analyser = audioContext.createAnalyser();
    analyser.smoothingTimeConstant = 0.8;
    analyser.fftSize = 256;
    const source = audioContext.createMediaStreamSource(track.mediaStream);
    source.connect(analyser);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const updateLevel = () => {
      analyser.getByteFrequencyData(dataArray);
      const average =
        dataArray.reduce((acc, value) => acc + value, 0) / bufferLength;
      const gainAdjustedLevel = Math.min(average * 2, 255); // Apply a gain of 2 for louder readings
      const level = gainAdjustedLevel / 256; // Normalize between 0 and 1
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

  private async stopTrack(track: LocalTrack<Track.Kind>) {
    if (this.room) {
      await this.room.localParticipant.setCameraEnabled(false);
      await this.room.localParticipant.setMicrophoneEnabled(false);
      const tracks = this.room.localParticipant.getTrackPublications();
      for (const track of tracks) {
        track.videoTrack?.stop();
        track.videoTrack?.mediaStreamTrack.stop();
        track.audioTrack?.stop();
        track.audioTrack?.mediaStreamTrack.stop();
      }
    }
    if (track) {
      track.stop();
      track.mediaStreamTrack.stop();
    }
    await this.room.disconnect(true);
  }

  async stopPreview() {
    console.log("checking tracks in stop preview", this.tracks.value);
    return navigator.locks.request(this.lockKey, async () => {
      this.tracks.value.forEach((track) => this.stopTrack(track));
      this.cameraEnabled.next(false);
      this.microphoneEnabled.next(false);
      this.tracks.next([]);
    });
  }
}
