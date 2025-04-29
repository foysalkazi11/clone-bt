import {
  CreateLocalTracksOptions,
  DataPacket_Kind,
  LocalParticipant,
  LocalTrack,
  Participant,
  RemoteParticipant,
  Room,
  RoomEvent,
  RoomOptions,
  ScreenShareCaptureOptions,
  Track,
} from "livekit-client";
import { BehaviorSubject, Subject } from "rxjs";
import { v4 as uuidV4 } from "uuid";
import { BrowserStorage } from "@av-meetup-core/utility";
import { AVSessionRoomState, AVStorageMap } from "@av-meetup-react/types";

export interface AvRoomMetadata {
  layout: "grid" | string;
  pinnedSpeakers: string[];
}

export interface AvRoomActiveDeviceMap {
  microphone?: string;
  camera?: string;
  speaker?: string;
}

export interface AVRoomDataMessage {
  payload?: Uint8Array;
  participant?: Participant;
  kind?: DataPacket_Kind;
  topic?: string;
}

export class AvMeetupRoom extends Room {
  readonly isCameraEnabledSubject = new BehaviorSubject<boolean>(
    this.localParticipant.isCameraEnabled,
  );
  readonly isMicrophoneEnabledSubject = new BehaviorSubject<boolean>(
    this.localParticipant.isMicrophoneEnabled,
  );
  readonly isScreenShareEnabledSubject = new BehaviorSubject<boolean>(
    this.localParticipant.isScreenShareEnabled,
  );
  readonly localParticipantSubject = new BehaviorSubject<LocalParticipant>(
    this.localParticipant,
  );
  readonly remoteParticipantsSubject = new BehaviorSubject<RemoteParticipant[]>(
    [],
  );
  readonly presentersSubject = new BehaviorSubject<Participant[]>([]);
  readonly dataMessageSubject = new Subject<AVRoomDataMessage>();
  readonly metadataSubject = new BehaviorSubject<AvRoomMetadata>({
    layout: "grid",
    pinnedSpeakers: [],
  });
  readonly activeDeviceMapSubject = new BehaviorSubject<
    Partial<AvRoomActiveDeviceMap>
  >({});
  private readonly uid: string;
  private localTracks: LocalTrack<Track.Kind>[] = [];
  private storage: BrowserStorage<AVStorageMap>;

  constructor(options: RoomOptions) {
    super(options);
    this.storage = new BrowserStorage(sessionStorage);
    this.uid = uuidV4();
    this.attachRoomListeners();
  }

  switchCameraDevice = async (deviceId: string) => {
    return navigator.locks.request(this.uid, async () => {
      const videoTrack = await this.getVideoTrackById(deviceId);
      const localTracks = this.localTracks;
      const previousVideoTrack = localTracks.find(
        (item) =>
          item.kind === Track.Kind.Video && item.source === Track.Source.Camera,
      );

      if (videoTrack) {
        await this.localParticipant.publishTrack(videoTrack);
        this.localTracks.push(videoTrack);
      }

      if (previousVideoTrack) {
        await this.localParticipant.unpublishTrack(previousVideoTrack);
        previousVideoTrack.stop();
        this.localTracks = localTracks.filter(
          (item) => item !== previousVideoTrack,
        );
      }
      this.setActiveDeviceMap({
        camera: deviceId,
      });
    });
  };

  switchMicrophoneDevice = async (deviceId: string) => {
    return navigator.locks.request(this.uid, async () => {
      const audioTrack = await this.getAudioTrackById(deviceId);
      const localTracks = this.localTracks;
      const previousAudioTrack = localTracks.find(
        (item) =>
          item.kind === Track.Kind.Audio &&
          item.source === Track.Source.Microphone,
      );

      if (audioTrack) {
        await this.localParticipant.publishTrack(audioTrack);
        this.localTracks.push(audioTrack);
      }

      if (previousAudioTrack) {
        await this.localParticipant.unpublishTrack(previousAudioTrack);
        previousAudioTrack.stop();
        this.localTracks = localTracks.filter(
          (item) => item !== previousAudioTrack,
        );
      }

      this.setActiveDeviceMap({
        microphone: deviceId,
      });
    });
  };

  switchSpeakerDevice = async (deviceId: string) => {
    return navigator.locks.request(this.uid, async () => {
      this.setActiveDeviceMap({
        speaker: deviceId,
      });
    });
  };

  enableCamera = async () => {
    return navigator.locks.request(this.uid, async () => {
      const options = await this.getDefaultVideoTrackOptions();
      if (options) {
        const tracks = await this.localParticipant.createTracks(options);
        if (tracks.length) {
          const track = tracks.find(
            (item) =>
              item.kind === Track.Kind.Video &&
              item.source === Track.Source.Camera,
          );
          if (track) {
            await this.publishTrack(track);
          }
        }
      }
    });
  };

  disableCamera = async () => {
    return navigator.locks.request(this.uid, async () => {
      const localTracks = this.localTracks;
      for (const track of localTracks) {
        if (
          track.kind === Track.Kind.Video &&
          track.source === Track.Source.Camera
        ) {
          await this.unpublishTrack(track);
        }
      }
    });
  };

  enableMicrophone = async () => {
    return navigator.locks.request(this.uid, async () => {
      const options = await this.getDefaultAudioTrackOptions();
      if (options) {
        const tracks = await this.localParticipant.createTracks(options);
        if (tracks.length) {
          for (const track of tracks) {
            await this.publishTrack(track);
          }
        }
      }
    });
  };

  disableMicrophone = async () => {
    return navigator.locks.request(this.uid, async () => {
      const localTracks = this.localTracks;
      for (const track of localTracks) {
        if (
          track.kind === Track.Kind.Audio &&
          track.source === Track.Source.Microphone
        ) {
          await this.unpublishTrack(track);
        }
      }
    });
  };

  enableScreenShare = async () => {
    return navigator.locks.request(this.uid, async () => {
      const prevScreenTrack = this.localTracks.find(
        (item) => item.source === Track.Source.ScreenShare,
      );
      if (prevScreenTrack) {
        await this.unpublishTrack(prevScreenTrack);
      }

      const screenTrack = await this.getScreenShareTrack();
      if (screenTrack) {
        await this.publishTrack(screenTrack);
      }
    });
  };

  disableScreenShare = async () => {
    return navigator.locks.request(this.uid, async () => {
      const localTracks = this.localTracks;
      for (const track of localTracks) {
        if (
          track.kind === Track.Kind.Video &&
          track.source === Track.Source.ScreenShare
        ) {
          await this.unpublishTrack(track);
        }
      }
    });
  };

  private onParticipantsChanged() {
    const remoteParticipants = Array.from(this.remoteParticipants.values());
    this.remoteParticipantsSubject.next(remoteParticipants);
    this.localParticipantSubject.next(this.localParticipant);
    this.presentersSubject.next(this.getActivePresenters());
    this.isCameraEnabledSubject.next(this.localParticipant.isCameraEnabled);
    this.isMicrophoneEnabledSubject.next(
      this.localParticipant.isMicrophoneEnabled,
    );
    this.isScreenShareEnabledSubject.next(
      this.localParticipant.isScreenShareEnabled,
    );
  }

  private onDisconnected() {
    this.detachRoomListeners();
  }

  private onDataReceived(
    payload?: Uint8Array,
    participant?: Participant,
    kind?: DataPacket_Kind,
    topic?: string,
  ) {
    this.dataMessageSubject.next({
      participant,
      payload,
      kind,
      topic,
    });
  }

  private attachRoomListeners() {
    this.on(RoomEvent.Connected, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantConnected, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantDisconnected, this.onParticipantsChanged)
      .on(RoomEvent.TrackMuted, this.onParticipantsChanged)
      .on(RoomEvent.TrackUnmuted, this.onParticipantsChanged)
      .on(RoomEvent.TrackPublished, this.onParticipantsChanged)
      .on(RoomEvent.TrackUnpublished, this.onParticipantsChanged)
      .on(RoomEvent.TrackSubscribed, this.onParticipantsChanged)
      .on(RoomEvent.TrackUnsubscribed, this.onParticipantsChanged)
      .on(RoomEvent.LocalTrackPublished, this.onParticipantsChanged)
      .on(RoomEvent.LocalTrackUnpublished, this.onParticipantsChanged)
      .on(RoomEvent.LocalAudioSilenceDetected, this.onParticipantsChanged)
      .on(RoomEvent.LocalTrackSubscribed, this.onParticipantsChanged)
      .on(RoomEvent.AudioPlaybackStatusChanged, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .on(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .on(RoomEvent.DataReceived, this.onDataReceived)
      .on(RoomEvent.RoomMetadataChanged, this.onRoomMetadataChanged)
      .once(RoomEvent.Disconnected, this.onDisconnected);
  }

  private detachRoomListeners() {
    this.off(RoomEvent.Connected, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantConnected, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantDisconnected, this.onParticipantsChanged)
      .off(RoomEvent.TrackMuted, this.onParticipantsChanged)
      .off(RoomEvent.TrackUnmuted, this.onParticipantsChanged)
      .off(RoomEvent.TrackPublished, this.onParticipantsChanged)
      .off(RoomEvent.TrackUnpublished, this.onParticipantsChanged)
      .off(RoomEvent.TrackSubscribed, this.onParticipantsChanged)
      .off(RoomEvent.TrackUnsubscribed, this.onParticipantsChanged)
      .off(RoomEvent.LocalTrackPublished, this.onParticipantsChanged)
      .off(RoomEvent.LocalTrackUnpublished, this.onParticipantsChanged)
      .off(RoomEvent.LocalAudioSilenceDetected, this.onParticipantsChanged)
      .off(RoomEvent.LocalTrackSubscribed, this.onParticipantsChanged)
      .off(RoomEvent.AudioPlaybackStatusChanged, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .off(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .off(RoomEvent.DataReceived, this.onDataReceived)
      .off(RoomEvent.RoomMetadataChanged, this.onRoomMetadataChanged);
  }

  private onRoomMetadataChanged = (metadata: string) => {
    this.metadataSubject.next(this.metadataJSON(metadata));
  };

  private metadataJSON(metadata?: string): AvRoomMetadata {
    let defaultMetadata: AvRoomMetadata = {
      layout: "grid",
      pinnedSpeakers: [],
    };
    if (metadata) {
      try {
        defaultMetadata = JSON.parse(metadata);
      } catch (e) {
        console.log(e);
      }
    } else if (this.metadata) {
      try {
        defaultMetadata = JSON.parse(this.metadata);
      } catch (e) {
        console.log(e);
      }
    }
    return defaultMetadata;
  }

  private setSessionState(
    callback: (state?: AVSessionRoomState) => AVSessionRoomState,
  ) {
    const sessionState = this.storage.getItem("session-state");
    this.storage.setItem("session-state", callback(sessionState));
  }

  private setActiveDeviceMap(activeDeviceMap: Partial<AvRoomActiveDeviceMap>) {
    const value = this.activeDeviceMapSubject.value;
    this.activeDeviceMapSubject.next({
      ...value,
      ...activeDeviceMap,
    });

    this.setSessionState((state) => {
      if (state) {
        return {
          ...state,
          defaultCamera: value.camera ?? state.defaultCamera,
          defaultMicrophone: value.microphone ?? state.defaultMicrophone,
          defaultSpeaker: value.speaker ?? state.defaultSpeaker,
        };
      }
      return {
        isCameraEnabled: this.localParticipant.isCameraEnabled,
        isMicrophoneEnabled: this.localParticipant.isMicrophoneEnabled,
        defaultCamera: value.camera,
        defaultMicrophone: value.microphone,
        defaultSpeaker: value.speaker,
      };
    });
  }

  private async getDefaultTrackOptions(): Promise<
    CreateLocalTracksOptions | undefined
  > {
    const videoDevices = await Room.getLocalDevices("videoinput");
    const audioDevices = await Room.getLocalDevices("audioinput");

    const activeDeviceMap = this.activeDeviceMapSubject.value;

    const options: CreateLocalTracksOptions = {};

    if (videoDevices.length) {
      let selectedDevice: MediaDeviceInfo | undefined;
      if (activeDeviceMap.camera) {
        selectedDevice = videoDevices.find(
          (item) => item.deviceId === activeDeviceMap.camera,
        );
      } else {
        selectedDevice = videoDevices[0];
      }
      if (selectedDevice) {
        options.video = { deviceId: { exact: selectedDevice.deviceId } };
      }
    }

    if (audioDevices.length) {
      let selectedDevice: MediaDeviceInfo | undefined;
      if (activeDeviceMap.microphone) {
        selectedDevice = audioDevices.find(
          (item) => item.deviceId === activeDeviceMap.microphone,
        );
      } else {
        selectedDevice = audioDevices[0];
      }
      if (selectedDevice) {
        options.audio = { deviceId: { exact: selectedDevice.deviceId } };
      }
    }

    return options;
  }

  private async getDefaultVideoTrackOptions(): Promise<
    CreateLocalTracksOptions | undefined
  > {
    const devices = await Room.getLocalDevices("videoinput");
    const activeDeviceMap = this.activeDeviceMapSubject.value;
    let selectedDevice: MediaDeviceInfo | undefined = undefined;
    if (devices.length) {
      if (activeDeviceMap.camera) {
        selectedDevice = devices.find(
          (item) => item.deviceId === activeDeviceMap.camera,
        );
      } else {
        selectedDevice = devices[0];
      }
    }
    if (selectedDevice) {
      return {
        video: { deviceId: { exact: selectedDevice?.deviceId } },
      };
    }
    return undefined;
  }

  private async getDefaultAudioTrackOptions(): Promise<
    CreateLocalTracksOptions | undefined
  > {
    const devices = await Room.getLocalDevices("audioinput");
    const activeDeviceMap = this.activeDeviceMapSubject.value;
    let selectedDevice: MediaDeviceInfo | undefined = undefined;
    if (devices.length) {
      if (activeDeviceMap.microphone) {
        selectedDevice = devices.find(
          (item) => item.deviceId === activeDeviceMap.microphone,
        );
      } else {
        selectedDevice = devices[0];
      }
    }
    if (selectedDevice) {
      return {
        audio: { deviceId: { exact: selectedDevice?.deviceId } },
      };
    }
    return undefined;
  }

  private async getVideoTrackById(
    deviceId: string,
  ): Promise<LocalTrack | undefined> {
    const options: CreateLocalTracksOptions = {
      video: { deviceId: { exact: deviceId } },
    };
    const localTracks = await this.localParticipant.createTracks(options);
    return localTracks.find(
      (item) =>
        item.kind === Track.Kind.Video && item.source === Track.Source.Camera,
    );
  }

  private async getAudioTrackById(
    deviceId: string,
  ): Promise<LocalTrack | undefined> {
    const options: CreateLocalTracksOptions = {
      audio: { deviceId: { exact: deviceId } },
    };
    const localTracks = await this.localParticipant.createTracks(options);
    return localTracks.find(
      (item) =>
        item.kind === Track.Kind.Audio &&
        item.source === Track.Source.Microphone,
    );
  }

  private async getScreenShareTrack(options?: ScreenShareCaptureOptions) {
    console.log("📥 Attempting to get screen share track...");

    const screenTracks =
      await this.localParticipant.createScreenTracks(options);
    console.log("🎥 Available screen tracks:", screenTracks);

    const screenTrack = screenTracks.find(
      (item) => item.source === Track.Source.ScreenShare,
    );

    console.log("✅ Selected screen share track:", screenTrack);
    return screenTrack;
  }

  private async publishTrack(track: LocalTrack) {
    if (track) {
      console.log("📤 Publishing track:", track);
      this.localTracks.push(track);
      await this.localParticipant.publishTrack(track);
      console.log("✅ Track published");
    } else {
      console.warn("⚠️ Tried to publish undefined track");
    }
  }

  private async unpublishTrack(track: LocalTrack) {
    if (track) {
      console.log("🗑️ Unpublishing track:", track);
      await this.localParticipant.unpublishTrack(track);
      this.localTracks = this.localTracks.filter((item) => item !== track);
      track.stop();
      console.log("✅ Track unpublished and stopped");
    }
  }

  private getActivePresenters = () => {
    const presenters: Participant[] = [];
    if (this.localParticipant.isScreenShareEnabled) {
      console.log(
        "🧑‍💻 Local participant is sharing screen:",
        this.localParticipant.identity,
      );
      presenters.push(this.localParticipant);
    }
    presenters.push(...Array.from(this.remoteParticipants.values()));

    return presenters;
  };
}
