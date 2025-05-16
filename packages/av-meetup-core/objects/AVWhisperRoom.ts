import { RemoteParticipant, Room } from "livekit-client";
import { AVWhisperParticipant } from "./AVWhisperParticipant";
import { MeetupActions } from "@av-meetup-react/types";
import { RefObject } from "react";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import Pusher, { Channel } from "pusher-js";
import { useMeetupActions } from "@av-meetup-react/contexts";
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
  private actions!: ReturnType<typeof useMeetupActions>;
  private readonly emitter = new RxTypedEmitter<MeetupWhisperPusherEvents>();
  private lastStateOfMicrophone: "enabled" | "disabled" | "idle" = "idle";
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

  startWhisper = async (id: string) => {
    const participant = this.participants.get(id);
    if (!participant) {
      return;
    }
    const isMicrophoneEnabled = this.actions.getIsMicrophoneEnabled();
    this.lastStateOfMicrophone = isMicrophoneEnabled ? "enabled" : "disabled";
    try {
      console.log("Mic status", isMicrophoneEnabled);
      if (isMicrophoneEnabled) {
        await this.actions.disableMicrophone();
      }
      await participant.addLocalTracksToPeerConnection();
    } catch (err) {
      console.error("❌ Error in startWhisper:", err);
    }
  };

  stopWhisper = async (id: string) => {
    console.log("stop Whisper called with id", id);
    let participant = this.participants.get(id);
    const isMicrophoneEnabled = this.lastStateOfMicrophone === "enabled";
    console.log("Mic status", isMicrophoneEnabled);
    if (isMicrophoneEnabled) {
      this.actions.enableMicrophone();
    }
    console.log("Microphone enabled for ", id);
    if (!participant) {
      return;
    }
    participant.audioElement?.remove();
    await participant.removeLocalTracksFromPeerConnection();
  };

  // When a new participant joins
  onParticipantConnected = async (participant: RemoteParticipant) => {
    const whisperParticipant = await this.addParticipant(participant.identity);
    const offer = await whisperParticipant.createOffer();
    if (offer) {
      const sid = await this.room.getSid();
      await this.emitPusherEvent(MeetupWhisperPusherEventsEnum.OFFER, {
        meetup: sid,
        from: this.room.localParticipant?.identity,
        to: participant.identity,
        offer: offer!,
      });
    }
  };

  // When a participant leaves
  onParticipantDisconnected = (participant: RemoteParticipant) => {
    this.removeParticipant(participant.identity);
  };

  emitPusherEvent = async <EventType extends keyof MeetupWhisperPusherEvents>(
    event: EventType,
    data: MeetupWhisperPusherEvents[EventType],
  ) => {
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

    const participant = await this.addParticipant(identity);

    await participant.addOffer(offer);

    const answer = await participant.createAnswer();

    if (answer) {
      const sid = await this.room.getSid();
      await this.emitPusherEvent(MeetupWhisperPusherEventsEnum.ANSWER, {
        meetup: sid,
        from: this.room.localParticipant?.identity,
        to: identity,
        answer: answer,
      });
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

  private handleHangup = async (data: WhisperPusherHangedEvent) => {
    await this.stopWhisper(data.to);
    console.log("stop whisper called for person", data.from);
    this.emitter.emit(MeetupWhisperPusherEventsEnum.HANGUP, data);
  };

  private handleAccepted = async (data: WhisperPusherAcceptedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.ACCEPTED, data);
    try {
      const participant = this.participants.get(data.from);
      if (!participant) {
        console.error("Participant not found for:", data.from);
        return;
      }

      // this.startWhisper(data.from);

      if (data.offer) {
        await participant.addOffer(data.offer);
        await this.startWhisper(data.from);
        const answer = await participant.createAnswer({
          offerToReceiveAudio: true,
        });

        if (!answer) {
          return;
        }

        // Send the answer to the participant
        await participant.addAnswer(answer);
      } else {
        await this.startWhisper(data.from);
      }
      // Handle offer and answer creation+
    } catch (error) {}
  };

  private handleRejected = async (data: WhisperPusherRejectedEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.REJECTED, data);
  };

  private handleNotAnswered = (data: WhisperPusherNotAnsweredEvent) => {
    this.emitter.emit(MeetupWhisperPusherEventsEnum.NOT_ANSWERED, data);
  };

  private addParticipant = async (id: string) => {
    const remote = this.participants.get(id);
    if (remote) {
      return remote;
    }
    const participant = new AVWhisperParticipant(id, this.container);
    this.participants.set(id, participant);
    participant.iceCandidatesSubject.subscribe(async (candidates) => {
      await this.onIceCandidatesGenerate(id, candidates);
    });

    participant.negotiationNeededSubject.subscribe(async () => {
      await this.onNegotiationNeeded(id);
    });
    await participant.connect();
    return participant;
  };

  private onIceCandidatesGenerate = async (
    id: string,
    candidates: RTCIceCandidateInit[],
  ) => {
    if (!candidates) {
      return;
    }
    const sid = await this.room.getSid();
    return this.emitPusherEvent(MeetupWhisperPusherEventsEnum.CANDIDATE, {
      meetup: sid,
      from: this.room.localParticipant?.identity,
      to: id,
      candidates: candidates!,
    });
  };

  private onNegotiationNeeded = async (id: string) => {
    const participant = this.participants.get(id);
    if (!participant) {
      return;
    }
    const offer = await participant.createOffer();
    if (!offer) {
      return;
    }
    const sid = await this.room.getSid();
    return this.emitPusherEvent(MeetupWhisperPusherEventsEnum.OFFER, {
      meetup: sid,
      from: this.room.localParticipant?.identity,
      to: id,
      offer: offer!,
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
