import { RemoteParticipant, Room } from "livekit-client";
import { MeetupActions } from "@av-meetup-react/types";
import { RefObject } from "react";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import Pusher, { Channel } from "pusher-js";
import { useMeetupActions } from "@av-meetup-react/contexts";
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

interface AVWhisperRoomOptions {
  actions: MeetupActions;
  pusher: Pusher;
  service: MeetupService;
}

export class AVWhisperRoom {
  readonly rooms: Map<string, AVWhisper> = new Map();
  private channel: Channel;
  private actions!: ReturnType<typeof useMeetupActions>;
  private readonly emitter = new RxTypedEmitter<MeetupWhisperPusherEvents>();
  private lastStateOfMicrophone: "enabled" | "disabled" | "idle" = "idle";
  private readonly lockKey = "whisper-operations-lock";

  constructor(
    private readonly room: Room,
    private readonly container: RefObject<HTMLDivElement>,
    private readonly options: AVWhisperRoomOptions,
    actions: ReturnType<typeof useMeetupActions>, // Inject actions
  ) {
    this.actions = actions;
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

  startWhisper = async (id: string, token: string, server: string) => {
    await this.withLock(async () => {
      const isMicrophoneEnabled = this.actions.getIsMicrophoneEnabled();
      const participant = await this.addParticipant(id, token, server);
      this.lastStateOfMicrophone = isMicrophoneEnabled ? "enabled" : "disabled";
      try {
        console.log("Mic status", isMicrophoneEnabled);
        if (isMicrophoneEnabled) {
          await this.actions.disableMicrophone();
        }
      } catch (err) {
        console.error("❌ Error in startWhisper:", err);
      }
    });
  };

  stopWhisper = async (id: string) => {
    await this.withLock(async () => {
      console.log("stop Whisper called with id", id);
      await this.removeParticipant(id);
      const isMicrophoneEnabled = this.lastStateOfMicrophone === "enabled";
      console.log("Mic status", isMicrophoneEnabled);
      if (isMicrophoneEnabled) {
        this.actions.enableMicrophone();
      }
      console.log("Microphone enabled for ", id);
    });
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
  };

  private handleHangup = async (data: WhisperPusherHangedEvent) => {
    await this.stopWhisper(data.to);
    console.log("stop whisper called for person", data.from);
    this.emitter.emit(MeetupWhisperPusherEventsEnum.HANGUP, data);
  };

  private handleAccepted = async (data: WhisperPusherAcceptedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.ACCEPTED, data);
    try {
      const participant = this.rooms.get(data.from);
      if (!participant) {
        console.error("Participant not found for:", data.from);
        return;
      }

      await this.startWhisper(data.room, data.token, data.serverUri);

      // Handle offer and answer creation+
    } catch (error) {}
  };

  private handleRejected = async (data: WhisperPusherRejectedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.REJECTED, data);
  };

  private handleNotAnswered = (data: WhisperPusherNotAnsweredEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.NOT_ANSWERED, data);
  };

  private addParticipant = async (
    id: string,
    token: string,
    server: string,
  ) => {
    const remote = this.rooms.get(id);
    if (remote) {
      return remote;
    }
    const whisper = new AVWhisper(id, token, server, this.container);
    this.rooms.set(id, whisper);
    await whisper.connect();
    return whisper;
  };

  /** Remove a participant */
  private removeParticipant = async (id: string) => {
    const remoteParticipant = this.rooms.get(id);
    if (remoteParticipant) {
      await remoteParticipant.close();
      this.rooms.delete(id);
    }
  };

  /** Close and cleanup */
  public close = () => {
    const participantIds = Array.from(this.rooms.keys());

    for (const id of participantIds) {
      this.removeParticipant(id);
    }
  };

  private withLock<T>(fn: () => Promise<T>) {
    return new Promise((resolve, reject) => {
      return navigator.locks.request(this.lockKey, async () => {
        try {
          const ss = fn();
          resolve(ss);
        } catch (error) {
          reject(error);
        }
      });
    });
  }
}
