"use client";

import {
  LocalTrack,
  Track,
  Room,
  CreateLocalTracksOptions,
} from "livekit-client";
import { BehaviorSubject } from "rxjs";
import { BrowserStorage } from "@av-meetup-core/utility/browser-storage";
import {
  AVSessionRoomState,
  AVStorageMap,
  PreviewBackgroundType,
  PreviewBlurLevel,
} from "@av-meetup-react/types";
import { ActiveDeviceMap } from "@av-meetup-core/types";
import { v4 as uuidV4 } from "uuid";
import {
  BackgroundBlur,
  BackgroundOptions,
  ProcessorWrapper,
  supportsBackgroundProcessors,
  VirtualBackground,
} from "@livekit/track-processors";
import { SessionState } from "@aws-amplify/core/internals/utils";

export class PreviewManager {
  private static _shared: PreviewManager;
  readonly id = uuidV4();
  private readonly room = new Room({ stopLocalTrackOnUnpublish: true });
  private readonly storage = new BrowserStorage<AVStorageMap>(sessionStorage);
  private readonly lockKey = "preview-operations-lock";

  tracks = new BehaviorSubject<LocalTrack<Track.Kind>[]>([]);
  cameraEnabled = new BehaviorSubject<boolean>(true);
  microphoneEnabled = new BehaviorSubject<boolean>(true);
  activeDeviceMap = new BehaviorSubject<ActiveDeviceMap>({});
  microphoneLevel = new BehaviorSubject<number>(0);
  backgroundType = new BehaviorSubject<PreviewBackgroundType>("none");
  blurLevel = new BehaviorSubject<PreviewBlurLevel>(null);
  virtualBackgroundUrl = new BehaviorSubject<string>("");

  static get shared() {
    if (!this._shared) this._shared = new PreviewManager();
    return this._shared;
  }

  constructor() {
    this.updateStateFromStorage();
  }

  private updateStateFromStorage() {
    const sessionState = this.storage.getItem("session-state");
    if (!sessionState) {
      return;
    }
    this.cameraEnabled.next(sessionState.isCameraEnabled);
    this.microphoneEnabled.next(sessionState.isMicrophoneEnabled);
    this.activeDeviceMap.next({
      camera: sessionState.defaultCamera,
      microphone: sessionState.defaultMicrophone,
      speaker: sessionState.defaultSpeaker,
    });
    this.blurLevel.next(sessionState.blurLevel ?? "none");
    this.backgroundType.next(sessionState.backgroundType ?? "none");
    this.virtualBackgroundUrl.next(sessionState.virtualBackgroundUrl ?? "none");
  }

  private updateStateToStorage() {
    const sessionState = this.storage.getItem("session-state");
    const cameraEnabled = sessionState?.isCameraEnabled;
    const microphoneEnabled = sessionState?.isMicrophoneEnabled;
    const activeDeviceMap = this.activeDeviceMap.value;
    const defaultCamera = this.activeDeviceMap.value.camera;
    const defaultMicrophone = this.activeDeviceMap.value.microphone;
    const defaultSpeaker = activeDeviceMap.speaker;
    const backgroundType = this.backgroundType.value;
    const blurLevel = this.blurLevel.value;
    const virtualBackgroundUrl = this.virtualBackgroundUrl.value;
    this.storage?.setItem("session-state", {
      isCameraEnabled: cameraEnabled!,
      isMicrophoneEnabled: microphoneEnabled!,
      backgroundType,
      blurLevel,
      virtualBackgroundUrl,
      defaultCamera,
      defaultMicrophone,
      defaultSpeaker,
    });
  }

  private blurRadiusMap = {
    none: 0,
    light: 8,
    medium: 15,
    strong: 22,
  };

  private applyVirtualBackgroundProcessor = async (
    url: string,
  ): Promise<ProcessorWrapper<BackgroundOptions>> => {
    console.log(
      `[PreviewProvider] Creating virtual background processor with URL: ${url}`,
    );
    return VirtualBackground(url);
  };

  private applyBlurProcessor = async (
    level: PreviewBlurLevel,
  ): Promise<ProcessorWrapper<BackgroundOptions> | null> => {
    console.log(`[PreviewProvider] Received blur level: ${level}`);
    if (level === null) {
      console.error("[PreviewProvider] No blur level set, skipping processor.");
      return null;
    }

    const radius = this.blurRadiusMap[level];
    return BackgroundBlur(radius);
  };

  applyProcessorToTrack = async (
    track: LocalTrack<Track.Kind>,
  ): Promise<void> => {
    if (!supportsBackgroundProcessors) {
      console.warn("[PreviewProvider] Background processors not supported.");
      return;
    }

    const level = this.blurLevel.value;
    const type = this.backgroundType.value;
    const url = this.virtualBackgroundUrl.value;

    // Stop the existing processor
    await track.stopProcessor();

    let processor: ProcessorWrapper<BackgroundOptions> | null = null;

    if (type === "blur" && level) {
      processor = await this.applyBlurProcessor(level);
    } else if (type === "virtual" && url && url !== "none") {
      processor = await this.applyVirtualBackgroundProcessor(url);
    }

    if (processor) {
      await track.setProcessor(processor);
    } else {
      console.error(
        "[PreviewProvider] No processor was created, skipping application",
      );
    }
  };

  private applyProcessor = async () => {
    // Wait for 1.5 seconds
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const tracks = this.tracks.value.filter(
      (track) => track.kind === Track.Kind.Video,
    );

    for (const track of tracks) {
      await this.applyProcessorToTrack(track);
    }
  };

  removeFilters = async () => {
    this.backgroundType.next("none");
    this.blurLevel.next("none");
    this.virtualBackgroundUrl.next("none");
    this.updateStateToStorage();
    await this.applyProcessor();
  };

  updateBlurLevel = async (
    level: PreviewBlurLevel | "none" = "none",
    storeValue: boolean = true,
  ) => {
    this.blurLevel.next(level);
    this.backgroundType.next("blur");
    if (storeValue) {
      this.updateStateToStorage();
    }
    await this.applyProcessor();
  };

  updateVirtualBackgroundUrl = async (url: string | "none" = "none") => {
    this.virtualBackgroundUrl.next(url);
    this.backgroundType.next("virtual");
    this.updateStateToStorage();
    await this.applyProcessor();
  };

  private async getDevices() {
    const audioInput = await Room.getLocalDevices("audioinput");
    const videoInput = await Room.getLocalDevices("videoinput");
    const audioOutput = await Room.getLocalDevices("audiooutput");
    return { audioInput, videoInput, audioOutput };
  }

  private async createTrackOptionsFromSession(
    sessionState?: AVSessionRoomState,
  ): Promise<CreateLocalTracksOptions | undefined> {
    if (!sessionState) return undefined;
    const devices = await this.getDevices();
    const activeDeviceMap = this.activeDeviceMap.value;

    const audio = devices.audioInput;
    const video = devices.videoInput;
    let videoDevice: MediaDeviceInfo | undefined = undefined;
    if (sessionState.isCameraEnabled) {
      videoDevice = sessionState.defaultCamera
        ? video.find((item) => item.deviceId === sessionState.defaultCamera)
        : video[0];
    }
    let audioDevice: MediaDeviceInfo | undefined = undefined;
    if (sessionState.isMicrophoneEnabled) {
      audioDevice = sessionState.defaultMicrophone
        ? audio.find((item) => item.deviceId === sessionState.defaultMicrophone)
        : audio[0];
    }
    this.activeDeviceMap.next({
      ...activeDeviceMap,
      camera: videoDevice?.deviceId,
      microphone: audioDevice?.deviceId,
    });

    if (!videoDevice && !audioDevice) {
      console.log("returning as both are off");
      return {
        video: undefined,
        audio: undefined,
      };
    }

    return {
      video: videoDevice?.deviceId
        ? { deviceId: { exact: videoDevice.deviceId } }
        : undefined,
      audio: audioDevice?.deviceId
        ? { deviceId: { exact: audioDevice.deviceId } }
        : undefined,
    };
  }

  private async createTrackOptions(): Promise<CreateLocalTracksOptions> {
    const devices = await this.getDevices();
    const activeDeviceMap = this.activeDeviceMap.value;

    const audio = devices.audioInput;
    const video = devices.videoInput;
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

    console.log("both camera and mic are available");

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
      const sessionState = this.storage.getItem("session-state");
      const tracksOptions = sessionState
        ? await this.createTrackOptionsFromSession(sessionState)
        : await this.createTrackOptions();

      if (tracksOptions) {
        const tracks =
          await this.room.localParticipant.createTracks(tracksOptions);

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
        // Reapply existing filters when camera is re-enabled
        await this.applyProcessor();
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

      const newTracks = await this.room.localParticipant.createTracks({
        video: { deviceId: { exact: deviceId } },
      });

      const newVideoTrack = newTracks.find(
        (track) => track.kind === Track.Kind.Video,
      );

      if (newVideoTrack) {
        await this.applyProcessorToTrack(newVideoTrack);
        this.tracks.next([...this.tracks.value, newVideoTrack]);
      }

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
