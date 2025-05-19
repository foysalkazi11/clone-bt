import { LocalParticipant, RemoteParticipant, Room } from "livekit-client";
import { MeetupActions } from "@av-meetup-react/types";
import { RefObject } from "react";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import {
  MeetupWhisperPusherEvents,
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
  service: MeetupService;
}

export class AVWhisperRoom {
  readonly rooms: Map<string, AVWhisper> = new Map();
  private readonly emitter = new RxTypedEmitter<MeetupWhisperPusherEvents>();
  private lastStateOfMicrophone: "enabled" | "disabled" | "idle" = "idle";
  private readonly lockKey = "whisper-operations-lock";

  constructor(
    private readonly room: Room,
    private readonly container: RefObject<HTMLDivElement>,
    private readonly options: AVWhisperRoomOptions,
  ) {
    this.onDataReceived();
    console.log("[AVWhisperRoom] Initialized with room:", room.name);
  }

  get events(): Omit<RxTypedEmitter<MeetupWhisperPusherEvents>, "emit"> {
    return this.emitter;
  }

  startWhisper = async (id: string, token: string, server: string) => {
    console.log(`[AVWhisperRoom] startWhisper() called for ID: ${id}`);
    await this.withLock(async () => {
      console.log(
        `[AVWhisperRoom] Acquired lock to start whisper with ID: ${id}`,
      );
      await this.addParticipant(id, token, server);
    });
  };

  stopWhisper = async (id: string) => {
    console.log(`[AVWhisperRoom] stopWhisper() called for ID: ${id}`);
    await this.withLock(async () => {
      console.log(
        `[AVWhisperRoom] Acquired lock to stop whisper with ID: ${id}`,
      );
      await this.removeParticipant(id);
    });
  };

  handleEvent = async (
    event: MeetupWhisperPusherEventsEnum,
    data:
      | WhisperPusherInitiatedEvent
      | WhisperPusherAcceptedEvent
      | WhisperPusherRejectedEvent
      | WhisperPusherNotAnsweredEvent
      | WhisperPusherHangedEvent,
  ) => {
    console.log("[AVWhisperRoom] handleEvent() - Event:", event, data);

    // 🔒 Prevent reacting to your own events
    if ("from" in data && data.from === this.room.localParticipant.identity) {
      console.log(`[AVWhisperRoom] Skipping self-emitted event: ${event}`);
      return;
    }

    switch (event) {
      case MeetupWhisperPusherEventsEnum.INITIATED:
        this.emitter.emit(event, data as WhisperPusherInitiatedEvent);
        break;

      case MeetupWhisperPusherEventsEnum.ACCEPTED:
        const accepted = data as WhisperPusherAcceptedEvent;
        this.emitter.emit(event, accepted);
        await this.startWhisper(
          accepted.room,
          accepted.token,
          accepted.serverUri,
        );
        break;

      case MeetupWhisperPusherEventsEnum.REJECTED:
        this.emitter.emit(event, data as WhisperPusherRejectedEvent);
        break;

      case MeetupWhisperPusherEventsEnum.NOT_ANSWERED:
        this.emitter.emit(event, data as WhisperPusherNotAnsweredEvent);
        break;

      case MeetupWhisperPusherEventsEnum.HANGUP:
        const hang = data as WhisperPusherHangedEvent;
        await this.stopWhisper(hang.to);
        this.emitter.emit(event, hang);
        break;

      default:
        console.warn(`Unknown event type received: ${event}`);
        break;
    }
  };

  private onDataReceived() {
    this.room.on("dataReceived", (payload, participant) => {
      try {
        const decoded = JSON.parse(new TextDecoder().decode(payload));
        console.log("📥 Received DataChannel event:", decoded);

        switch (decoded.event) {
          case "INITIATED":
            this.emitter.emit(
              MeetupWhisperPusherEventsEnum.INITIATED,
              decoded.data,
            );
            break;
          case "ACCEPTED":
            this.emitter.emit(
              MeetupWhisperPusherEventsEnum.ACCEPTED,
              decoded.data,
            );
            break;
          // handle other events similarly...
          default:
            console.warn(`Unknown event received: ${decoded.event}`);
        }
      } catch (err) {
        console.error("Failed to parse DataChannel message", err);
      }
    });
  }

  private addParticipant = async (
    id: string,
    token: string,
    server: string,
  ) => {
    console.log(`[AVWhisperRoom] addParticipant() - ID: ${id}`);
    const remote = this.rooms.get(id);
    if (remote) {
      console.log(`[AVWhisperRoom] Participant already exists for ID: ${id}`);
      return remote;
    }

    const whisper = new AVWhisper(id, token, server, this.container);
    this.rooms.set(id, whisper);
    console.log(`[AVWhisperRoom] Connecting whisper for ID: ${id}`);
    await whisper.connect();
    console.log(`[AVWhisperRoom] Whisper connected for ID: ${id}`);
    return whisper;
  };

  private removeParticipant = async (id: string) => {
    console.log(`[AVWhisperRoom] removeParticipant() - ID: ${id}`);
    const remoteParticipant = this.rooms.get(id);
    if (remoteParticipant) {
      await remoteParticipant.close();
      this.rooms.delete(id);
      console.log(`[AVWhisperRoom] Participant removed: ${id}`);
    } else {
      console.warn(`[AVWhisperRoom] No participant found with ID: ${id}`);
    }
  };

  public close = () => {
    console.log("[AVWhisperRoom] Closing all whisper connections...");
    const participantIds = Array.from(this.rooms.keys());
    for (const id of participantIds) {
      this.removeParticipant(id);
    }
  };

  private withLock<T>(fn: () => Promise<T>) {
    console.log("[AVWhisperRoom] Acquiring lock:", this.lockKey);
    return new Promise((resolve, reject) => {
      return navigator.locks.request(this.lockKey, async () => {
        try {
          const result = await fn();
          console.log("[AVWhisperRoom] Lock operation completed");
          resolve(result);
        } catch (error) {
          console.error("[AVWhisperRoom] Lock operation failed:", error);
          reject(error);
        }
      });
    });
  }
}
