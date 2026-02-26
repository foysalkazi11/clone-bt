import { Room } from "livekit-client";
import { MeetupActions, MeetupState } from "@av-meetup-react/types";
import { RefObject } from "react";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import Pusher, { Channel } from "pusher-js";
import { useMeetupActions, useMeetupState } from "@av-meetup-react/contexts";
import {
  MeetupWhisperPusherEvents,
  MeetupWhisperPusherEventsEmitter,
  MeetupWhisperPusherEventsEnum,
  WhisperPusherAcceptedEvent,
  WhisperPusherHangedEvent,
  WhisperPusherInitiatedEvent,
  WhisperPusherNotAnsweredEvent,
  WhisperPusherRejectedEvent,
} from "@av-meetup-react/types/meetup-whisper-pusher.events";
import { MeetupService } from "@av-meetup-core/services";
import { AVWhisper } from "@av-meetup-core/objects/AVWhisper";

interface RoomInfo {
  room: string;
  from: string;
  to: string;
  token?: string;
  serverUri?: string;
}

export class WhisperInfo {
  private readonly info = new Map<string, RoomInfo>();

  get all() {
    return this.info.values().toArray();
  }

  find(value: string) {
    return this.info
      .values()
      .find(
        (info) =>
          info.room === value || info.from === value || info.to === value,
      );
  }

  get(room: string) {
    return this.info.get(room);
  }

  update(info: RoomInfo) {
    this.info.set(info.room, info);
  }

  delete(room: string) {
    this.info.delete(room);
  }

  clear() {
    this.info.clear();
  }
}

interface RoomInfo {
  room: string;
  from: string;
  to: string;
  token?: string;
  serverUri?: string;
}
interface AVWhisperRoomOptions {
  actions: MeetupActions;
  pusher: Pusher;
  service: MeetupService;
}

export class AVWhisperRoom {
  readonly rooms: Map<string, AVWhisper> = new Map();
  readonly info = new WhisperInfo();
  private channel: Channel;
  private actions!: ReturnType<typeof useMeetupActions>;
  private readonly emitter = new RxTypedEmitter<MeetupWhisperPusherEvents>();
  private lastStateOfMicrophone: "enabled" | "disabled" | "idle" = "idle";
  private lastStateOfCamera: "enabled" | "disabled" | "idle" = "idle";
  private readonly lockKey = "whisper-operations-lock";
  private microphoneState: "enabled" | "disabled" = "disabled";

  constructor(
    private readonly room: Room,
    private readonly container: RefObject<HTMLDivElement | null>,
    private readonly options: AVWhisperRoomOptions,
    private isMicrophoneEnabledCallback: (isMicrophoneEnabled: boolean) => void,
  ) {
    this.actions = options.actions;
    this.channel = options.pusher.subscribe(
      this.GET_CHANNEL_NAME(this.room.localParticipant.identity),
    );
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.INITIATED,
      this.handleInitiated,
    );
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.ACCEPTED,
      this.handleAccepted,
    );
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.REJECTED,
      this.handleRejected,
    );
    this.channel.bind(MeetupWhisperPusherEventsEnum.HANGUP, this.handleHangup);
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.NOT_ANSWERED,
      this.handleNotAnswered,
    );
  }

  get events(): Omit<RxTypedEmitter<MeetupWhisperPusherEvents>, "emit"> {
    return this.emitter;
  }

  startWhisper = async (room: string) => {
    await this.withLock(async () => {
      const roomInfo = this.info.get(room);
      console.log("start Whisper called with with roomInfo", roomInfo);
      if (!roomInfo || !roomInfo.serverUri || !roomInfo.token) return;
      const isMicrophoneEnabled = this.actions.getIsMicrophoneEnabled();
      const isCameraEnabled = this.actions.getIsCameraEnabled();
      const participant = await this.addParticipant(
        room,
        roomInfo.token,
        roomInfo.serverUri,
      );
      console.log("Participant added for whisper ", participant);
      this.lastStateOfMicrophone = isMicrophoneEnabled ? "enabled" : "disabled";
      this.lastStateOfCamera = isCameraEnabled ? "enabled" : "disabled";
      this.actions.decreaseVolume();
      try {
        if (isMicrophoneEnabled) {
          await this.actions.disableMicrophone();
        }
        if (isCameraEnabled) {
          await this.actions.disableCamera();
        }
      } catch (err) {
        console.error("❌ Error in startWhisper:", err);
      }
      this.isMicrophoneEnabledCallback(true);
    });
  };

  stopWhisper = async (room: string) => {
    await this.withLock(async () => {
      console.log("stop Whisper called with id", room);
      await this.removeParticipant(room);
      this.actions.increaseVolume();
      const isMicrophoneEnabled = this.lastStateOfMicrophone === "enabled";
      const isCameraEnabled = this.lastStateOfCamera === "enabled";
      console.log("Mic status", isMicrophoneEnabled);
      if (isMicrophoneEnabled) {
        await this.actions.enableMicrophone();
      }

      if (isCameraEnabled) {
        this.actions.enableCamera();
      }
      console.log("Microphone enabled for ", room);
    });
    this.isMicrophoneEnabledCallback(false);
  };

  emitPusherEvent = async <
    EventType extends keyof MeetupWhisperPusherEventsEmitter,
  >(
    event: EventType,
    data: MeetupWhisperPusherEventsEmitter[EventType],
  ) => {
    if (event === MeetupWhisperPusherEventsEnum.INITIATED) {
      const message = data as Omit<
        WhisperPusherInitiatedEvent,
        "serverUri" | "token"
      >;
      this.info.update({
        room: data.room,
        from: data.from,
        to: data.to,
      });
      await this.options.service.pusherWhisperRequest({
        event: event,
        metadata: message.metadata,
        room: data.room,
        from: data.from,
        to: data.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.ACCEPTED) {
      const message = data as Omit<
        WhisperPusherAcceptedEvent,
        "serverUri" | "token"
      >;
      await this.options.service.pusherWhisperRequest({
        event: event,
        room: message.room,
        from: message.from,
        to: message.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.REJECTED) {
      await this.options.service.pusherWhisperRequest({
        event: event,
        room: data.room,
        from: data.from,
        to: data.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.HANGUP) {
      await this.options.service.pusherWhisperRequest({
        event: event,
        room: data.room,
        from: data.from,
        to: data.to,
      });
    }
  };

  private GET_CHANNEL_NAME = (identity: string): `cache-whisper-${string}` => {
    return `cache-whisper-${identity}`;
  };

  private handleInitiated = (data: WhisperPusherInitiatedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.INITIATED, data);
    this.info.update({
      room: data.room,
      from: data.from,
      to: data.to,
      token: data.token,
      serverUri: data.serverUri,
    });
  };

  enableMicrophone = async (updateParent: boolean = true) => {
    await this.withLock(async () => {
      for (let room of this.rooms.values()) {
        await room.enableMicrophone();
      }
      if (updateParent) {
        await this.actions.disableMicrophone();
      }
      this.isMicrophoneEnabledCallback(true);
    });
  };

  disableMicrophone = async (updateParent: boolean = true) => {
    await this.withLock(async () => {
      for (let room of this.rooms.values()) {
        await room.disableMicrophone();
      }
      if (updateParent) {
        await this.actions.enableMicrophone();
      }
      this.isMicrophoneEnabledCallback(false);
    });
  };

  private handleHangup = async (data: WhisperPusherHangedEvent) => {
    await this.stopWhisper(data.room);
    console.log("stop whisper called for person", data.from);
    this.emitter.emit(MeetupWhisperPusherEventsEnum.HANGUP, data);
    this.info.delete(data.room);
  };

  private handleAccepted = async (data: WhisperPusherAcceptedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.ACCEPTED, data);
    console.log("Whisper accepted for(data.from)", data.from);
    try {
      this.info.update({
        room: data.room,
        from: data.from,
        to: data.to,
        token: data.token,
        serverUri: data.serverUri,
      });

      await this.startWhisper(data.room);
      console.log("Whisper started for:", data.from);
      // Handle offer and answer creation+
    } catch (error) {}
  };

  private handleRejected = async (data: WhisperPusherRejectedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.REJECTED, data);
    this.info.delete(data.room);
  };

  private handleNotAnswered = (data: WhisperPusherNotAnsweredEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.NOT_ANSWERED, data);
    this.info.delete(data.room);
  };

  private addParticipant = async (
    room: string,
    token: string,
    server: string,
  ) => {
    const remote = this.rooms.get(room);
    if (remote) {
      return remote;
    }
    const whisper = new AVWhisper(room, token, server, this.container);
    this.rooms.set(room, whisper);
    await whisper.connect();
    return whisper;
  };

  /** Remove a participant */
  private removeParticipant = async (room: string) => {
    const remoteParticipant = this.rooms.get(room);
    console.log("removeParticipant called with room", room);
    console.log("remoteParticipant", remoteParticipant);
    if (remoteParticipant) {
      await remoteParticipant.close();
      this.rooms.delete(room);
      this.info.clear();
      console.log(
        "Whisper rooms and their info cleared",
        this.rooms,
        this.info,
      );
    }
    return remoteParticipant;
  };

  /** Close and cleanup */
  public close = async () => {
    const rooms = Array.from(this.rooms.keys());

    for (const room of rooms) {
      await this.removeParticipant(room);
    }
    this.rooms.clear();
    this.info.clear();
  };

  private withLock<T>(fn: () => Promise<T>) {
    return new Promise<T>((resolve, reject) => {
      return navigator.locks.request(this.lockKey, async () => {
        try {
          const result = await fn();
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });
    });
  }
}
