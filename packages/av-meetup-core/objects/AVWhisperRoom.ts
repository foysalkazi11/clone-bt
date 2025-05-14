import { RemoteParticipant, Room } from "livekit-client";
import { AVWhisperParticipant } from "./AVWhisperParticipant";
import { MeetupActions } from "@av-meetup-react/types";
import { RefObject } from "react";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import Pusher, { Channel } from "pusher-js";
import {
  MeetupWhisperPusherEvents,
  MeetupWhisperPusherEventsEnum,
  WhisperPusherAcceptedEvent,
  WhisperPusherAnswerEvent,
  WhisperPusherHangedEvent,
  WhisperPusherIceCandidateEvent,
  WhisperPusherInitiatedEvent,
  WhisperPusherNotAnsweredEvent,
  WhisperPusherOfferEvent,
  WhisperPusherRejectedEvent,
} from "@av-meetup-react/types/meetup-whisper-pusher.events";
import { MeetupService } from "@av-meetup-core/services";

interface AVWhisperRoomOptions {
  actions: MeetupActions;
  pusher: Pusher;
  service: MeetupService;
}

export class AVWhisperRoom {
  participants: Map<string, AVWhisperParticipant> = new Map();
  private channel: Channel;
  private answeredParticipants = new Set<string>(); // Tracks participants that have received an answer
  private readonly emitter = new RxTypedEmitter<MeetupWhisperPusherEvents>();

  constructor(
    private readonly room: Room,
    private readonly container: RefObject<HTMLDivElement>,
    private readonly options: AVWhisperRoomOptions,
  ) {
    console.log("AVWhisperRoom Initialized", this.room.state, this.room);
    this.channel = options.pusher.subscribe(
      this.GET_CHANNEL_NAME(this.room.localParticipant.identity),
    );
    this.channel.bind(MeetupWhisperPusherEventsEnum.OFFER, this.handleOffer);
    this.channel.bind(MeetupWhisperPusherEventsEnum.ANSWER, this.handleAnswer);
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.CANDIDATE,
      this.handleCandidate,
    );
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.INITIATED,
      this.handleInitiated,
    );
    this.channel.bind(MeetupWhisperPusherEventsEnum.HANGUP, this.handleHangup);
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.ACCEPTED,
      this.handleAccepted,
    );
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.REJECTED,
      this.handleRejected,
    );
    this.channel.bind(
      MeetupWhisperPusherEventsEnum.NOT_ANSWERED,
      this.handleNotAnswered,
    );
  }

  get events(): Omit<RxTypedEmitter<MeetupWhisperPusherEvents>, "emit"> {
    return this.emitter;
  }

  startWhisper = async (id: string) => {
    console.log(" Starting Whisper with:", id);

    let participant = this.participants.get(id);
    console.log("participant in av whisper room for whisper --", participant);

    if (!participant) {
      console.error(` No participant found with ID: ${id}`);
      return;
    }
    await participant.addLocalTracksToPeerConnection();
  };

  stopWhisper = async (id: string) => {
    console.log(" Stopping Whisper with:", id);

    let participant = this.participants.get(id);

    if (!participant) {
      console.error(` No participant found with ID: ${id}`);
      return;
    }
    console.log(` Sending whisper-stop signal to: ${id}`);
    const sid = await this.room.getSid();
    return this.emitPusherEvent(MeetupWhisperPusherEventsEnum.HANGUP, {
      meetup: sid,
      from: this.room.localParticipant?.identity,
      to: id,
    });
  };

  // When a new participant joins
  onParticipantConnected = async (participant: RemoteParticipant) => {
    await this.addParticipant(participant.identity);
    console.log(" New Participant Connected:", participant.identity);
  };

  // When a participant leaves
  onParticipantDisconnected = (participant: RemoteParticipant) => {
    this.removeParticipant(participant.identity);
    console.log(" New Participant Connected:", participant.identity);
  };

  emitPusherEvent = async <EventType extends keyof MeetupWhisperPusherEvents>(
    event: EventType,
    data: MeetupWhisperPusherEvents[EventType],
  ) => {
    console.log("emitPusherEvent", event, data);

    if (event === MeetupWhisperPusherEventsEnum.OFFER) {
      const message = data as WhisperPusherOfferEvent;
      await this.options.service.pusherWhisperRequest({
        event: event,
        offer: message.offer,
        meetup: data.meetup,
        from: data.from,
        to: data.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.ANSWER) {
      const message = data as WhisperPusherAnswerEvent;
      await this.options.service.pusherWhisperRequest({
        event: event,
        answer: message.answer,
        meetup: data.meetup,
        from: data.from,
        to: data.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.CANDIDATE) {
      const message = data as WhisperPusherIceCandidateEvent;
      await this.options.service.pusherWhisperRequest({
        event: event,
        candidates: message.candidates,
        meetup: data.meetup,
        from: data.from,
        to: data.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.INITIATED) {
      const message = data as WhisperPusherInitiatedEvent;
      await this.options.service.pusherWhisperRequest({
        event: event,
        metadata: message.metadata,
        meetup: data.meetup,
        from: data.from,
        to: data.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.ACCEPTED) {
      const message = data as WhisperPusherAcceptedEvent;
      await this.options.service.pusherWhisperRequest({
        event: event,
        meetup: message.meetup,
        from: message.from,
        to: message.to,
        offer: message.offer,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.REJECTED) {
      await this.options.service.pusherWhisperRequest({
        event: event,
        meetup: data.meetup,
        from: data.from,
        to: data.to,
      });
    } else if (event === MeetupWhisperPusherEventsEnum.HANGUP) {
      await this.options.service.pusherWhisperRequest({
        event: event,
        meetup: data.meetup,
        from: data.from,
        to: data.to,
      });
    }
  };

  private GET_CHANNEL_NAME = (identity: string): `cache-whisper-${string}` => {
    return `cache-whisper-${identity}`;
  };

  private handleOffer = async (data: WhisperPusherOfferEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.OFFER, data);
    const { offer } = data;
    const identity = data?.from;

    if (
      !identity ||
      !offer ||
      typeof offer !== "object" ||
      !offer.sdp ||
      !offer.type
    ) {
      console.error("❌ Invalid SDP Offer structure:", offer);
      return;
    }

    const participant = new AVWhisperParticipant(identity, this.container);
    this.participants.set(identity, participant);
    await participant.connect();

    console.log(`🔧 Adding offer to whisperParticipant [${identity}]`);
    await participant.addOffer(offer);

    console.log(`⚙️ Creating answer for whisperParticipant [${identity}]`);
    const answer = await participant.createAnswer();

    console.log(`📤 Sending answer to [${identity}]`, answer);

    if (answer) {
      console.log(`✅ Answer created for [${identity}]:`, answer);
      const sid = await this.room.getSid();
      await this.emitPusherEvent(MeetupWhisperPusherEventsEnum.ANSWER, {
        meetup: sid,
        from: this.room.localParticipant?.identity,
        to: identity,
        answer: answer,
      });
      console.log(`📤 Sent answer to [${identity}]`);
    } else {
      console.warn(`⚠️ No answer generated for [${identity}]`);
    }
  };

  private handleAnswer = async (data: WhisperPusherAnswerEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.ANSWER, data);
    const { answer } = data;
    const identity = data?.from;

    if (
      !identity ||
      !answer ||
      typeof answer !== "object" ||
      !answer.sdp ||
      !answer.type
    ) {
      console.error("❌ Invalid SDP Answer structure:", answer);
      return;
    }

    const whisperParticipant = this.participants.get(identity);
    if (!whisperParticipant) {
      console.warn(
        `⚠️ Whisper participant not found for identity: ${identity}`,
      );
      return;
    }

    await whisperParticipant.addAnswer(answer);
  };

  private handleCandidate = async (data: WhisperPusherIceCandidateEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.CANDIDATE, data);
    const candidates = data.candidates; // Fix here
    const id = data?.from;

    if (!candidates) {
      console.warn("No ICE Candidate to send.");
      return;
    }

    const participant = this.participants.get(id);
    if (!participant) {
      console.warn("No participant found for ICE Candidate.");
      return;
    }
    candidates.forEach((candidate) => {
      participant.addIceCandidate(candidate);
    });
  };

  private handleInitiated = (data: WhisperPusherInitiatedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.INITIATED, data);
  };

  private handleHangup = (data: WhisperPusherHangedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.HANGUP, data);
  };

  handleAccepted = async (data: WhisperPusherAcceptedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.ACCEPTED, data);
    if (this.answeredParticipants.has(data.from)) {
      console.log(
        "⚠️ Skipping answer creation, already handled for:",
        data.from,
      );
      return;
    }

    try {
      const participant = this.participants.get(data.from);
      if (!participant) {
        console.error("Participant not found for:", data.from);
        return;
      }

      // Handle offer and answer creation
      await participant.addOffer(data.offer);

      const answer = await participant.createAnswer();
      console.log("📥 Created Answer:", answer);

      if (!answer) {
        console.log("empty answer ==> ");
        return;
      }

      // Mark this participant as answered
      this.answeredParticipants.add(data.from);

      // Send the answer to the participant
      await participant.addAnswer(answer);
    } catch (error) {
      console.error("❌ Error handling ACCEPTED event in room:", error);
    }
  };

  private handleRejected = (data: WhisperPusherRejectedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.REJECTED, data);
  };

  private handleNotAnswered = (data: WhisperPusherNotAnsweredEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.NOT_ANSWERED, data);
  };

  private addParticipant = async (id: string) => {
    console.log("Adding RemoteParticipant:", id);
    console.log(
      "Adding LocalParticipant:",
      this.room.localParticipant?.identity,
    );

    if (!this.participants.has(id)) {
      const participant = new AVWhisperParticipant(id, this.container);
      this.participants.set(id, participant);
      participant.iceCandidatesSubject.subscribe({
        next: (candidate) => {
          console.log("ICE Candidate Subject Next:", candidate);
        },
      });
      participant.iceCandidatesSubject.subscribe(async (candidates) => {
        await this.onIceCandidatesGenerate(id, candidates);
      });
      await participant.connect();

      const offer = await participant.createOffer();
      console.log("createOffer ==> ", offer);
      if (offer) {
        const sid = await this.room.getSid();
        await this.emitPusherEvent(MeetupWhisperPusherEventsEnum.OFFER, {
          meetup: sid,
          from: this.room.localParticipant?.identity,
          to: id,
          offer: offer!,
        });
      }
    }
  };

  private onIceCandidatesGenerate = async (
    id: string,
    candidates: RTCIceCandidateInit[],
  ) => {
    console.log("onIceCandidatesGenerate", id, candidates);
    if (!candidates) {
      console.warn(" No ICE Candidate to send.");
      return;
    }
    console.log(` Sending ICE Candidate to ${id}:`, candidates);
    const sid = await this.room.getSid();
    return this.emitPusherEvent(MeetupWhisperPusherEventsEnum.CANDIDATE, {
      meetup: sid,
      from: this.room.localParticipant?.identity,
      to: id,
      candidates: candidates!,
    });
  };

  /** Remove a participant */
  private removeParticipant = (id: string) => {
    const remoteParticipant = this.participants.get(id);
    if (remoteParticipant) {
      remoteParticipant.close();
      this.participants.delete(id);
    }
  };

  /** Close and cleanup */
  public close = () => {
    const participantIds = Array.from(this.participants.keys());

    for (const id of participantIds) {
      this.removeParticipant(id);
    }
  };
}
