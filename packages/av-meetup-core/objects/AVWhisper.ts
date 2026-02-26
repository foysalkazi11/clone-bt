import {
  DataPacket_Kind,
  LocalParticipant,
  RemoteAudioTrack,
  RemoteParticipant,
  Room,
  RoomEvent,
  Track,
} from "livekit-client";
import { RefObject } from "react";
import { BehaviorSubject, Subject } from "rxjs";

export class AVWhisper {
  readonly room: Room;
  readonly connectionState = new BehaviorSubject<
    "idle" | "connected" | "disconnected"
  >("idle");

  private cameraState: "enabled" | "disabled" = "disabled";
  private microphoneState: "enabled" | "disabled" = "disabled";
  onEventReceived?: (event: string, data: any) => void;

  get isCameraEnabled() {
    return this.cameraState === "enabled";
  }

  get isMicrophoneEnabled() {
    return this.microphoneState === "enabled";
  }

  private withLock<T>(fn: () => Promise<T>) {
    return new Promise<T>((resolve, reject) => {
      return navigator.locks.request(this.identity, async () => {
        try {
          const result = await fn();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });
    });
  }

  private audioElement?: HTMLAudioElement;

  constructor(
    readonly identity: string,
    private readonly token: string,
    private readonly server: string,
    private readonly container: RefObject<HTMLDivElement | null>,
  ) {
    this.room = new Room({
      stopLocalTrackOnUnpublish: true,
    });
    this.attachRoomListeners();
  }

  private attachRoomListeners() {
    this.room
      .on(RoomEvent.Connected, this.onConnected)
      .on(RoomEvent.Disconnected, this.onDisconnected)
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
      .on(RoomEvent.VideoPlaybackStatusChanged, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .on(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .on(RoomEvent.TrackSubscriptionFailed, this.onParticipantsChanged)
      .on(RoomEvent.TrackStreamStateChanged, this.onParticipantsChanged)
      .on(RoomEvent.MetricsReceived, this.onParticipantsChanged)
      .on(RoomEvent.RoomMetadataChanged, this.onParticipantsChanged)
      .on(RoomEvent.DataReceived, this.onDataReceived);
  }

  private detachRoomListeners() {
    this.room
      .off(RoomEvent.Connected, this.onConnected)
      .off(RoomEvent.Disconnected, this.onDisconnected)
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
      .off(RoomEvent.LocalTrackSubscribed, this.onParticipantsChanged)
      .off(RoomEvent.LocalAudioSilenceDetected, this.onParticipantsChanged)
      .off(RoomEvent.AudioPlaybackStatusChanged, this.onParticipantsChanged)
      .off(RoomEvent.VideoPlaybackStatusChanged, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .off(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .off(RoomEvent.TrackSubscriptionFailed, this.onParticipantsChanged)
      .off(RoomEvent.TrackStreamStateChanged, this.onParticipantsChanged)
      .off(RoomEvent.MetricsReceived, this.onParticipantsChanged)
      .off(RoomEvent.RoomMetadataChanged, this.onParticipantsChanged)
      .off(RoomEvent.DataReceived, this.onDataReceived);
  }

  private onConnected = () => {
    this.connectionState.next("connected");
  };
  private onDisconnected = () => {
    this.connectionState.next("disconnected");
  };

  private onParticipantsChanged = async () => {
    this.room.remoteParticipants.values().forEach((participant) => {
      this.onParticipant(participant);
    });
  };

  // Receive whisper event handler
  private onDataReceived = (
    payload: Uint8Array,
    participant?: RemoteParticipant, // make it optional
    kind?: DataPacket_Kind,
    topic?: string,
  ) => {
    try {
      const decoded = new TextDecoder().decode(payload);
      const { event, data } = JSON.parse(decoded);

      const identity = participant?.identity || "local";

      console.log(
        "[AVWhisperRoom] Whisper event received from",
        identity,
        event,
        data,
      );
      this.onEventReceived?.(event, data);
    } catch (error) {
      console.error("[AVWhisperRoom] Failed to decode whisper data", error);
    }
  };

  private onParticipant = async (participant: RemoteParticipant) => {
    if (participant.isMicrophoneEnabled) {
      const audioPublication = participant?.getTrackPublication(
        Track.Source.Microphone,
      );
      const audioTrack = audioPublication?.audioTrack as RemoteAudioTrack;
      if (audioTrack) {
        this.addAudioTrack(audioTrack);
      } else {
        this.removeAudioTrack();
      }
    } else {
      this.removeAudioTrack();
    }
  };

  private addAudioTrack = (track: RemoteAudioTrack) => {
    this.audioElement = this.audioElement ? this.audioElement : new Audio();
    track.attach(this.audioElement);
    this.container.current?.appendChild(this.audioElement);
  };

  private removeAudioTrack = () => {
    if (this.audioElement) {
      this.audioElement.remove();
      this.audioElement = undefined;
    }
  };

  async connect() {
    await this.room.connect(this.server, this.token, { autoSubscribe: true });
    await this.enableMicrophone();
  }

  close = async () => {
    console.log("[AVWhisperRoom] Closing whisper room");
    await this.disableMicrophone();
    await this.withLock(async () => {
      await this.room.disconnect(true);
      this.detachRoomListeners();
    });
  };

  enableMicrophone = async () => {
    await this.withLock(async () => {
      await this.room.localParticipant.setMicrophoneEnabled(true);
      this.microphoneState = "enabled";
    });
  };

  disableMicrophone = async () => {
    await this.withLock(async () => {
      await this.room.localParticipant.setMicrophoneEnabled(false);
      this.microphoneState = "disabled";
    });
  };

  enableCamera = async () => {
    await this.withLock(async () => {
      await this.room.localParticipant.setCameraEnabled(true);
      this.cameraState = "enabled";
    });
  };

  disableCamera = async () => {
    await this.withLock(async () => {
      await this.room.localParticipant.setCameraEnabled(false);
      this.cameraState = "disabled";
    });
  };
}
