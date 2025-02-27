import { RemoteParticipant } from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";

export enum AudioControlActions {
  Mute = "mute",
  Unmute = "unmute",
}

export interface AudioControlEvent {
  action: AudioControlActions;
}

/**
 * 🔹 Whisper Control Actions Enum
 */
export enum WhisperControlActions {
  Offer = "offer",
  Answer = "answer",
  IceCandidate = "ice-candidate",
}

/**
 * 🔹 Whisper Control Events Interfaces
 */
export interface WhisperOfferEvent {
  action: WhisperControlActions.Offer;
  offer: string; // Base64-encoded SDP Offer
}

export interface WhisperAnswerEvent {
  action: WhisperControlActions.Answer;
  answer: string; // Base64-encoded SDP Answer
}

export interface WhisperIceCandidateEvent {
  action: WhisperControlActions.IceCandidate;
  candidate: RTCIceCandidateInit;
}

/**
 * 🔹 Main Data Channel Events Interface (Merged)
 */
export interface MeetupDataChannelEvents {
  // Audio Control
  "audio-control": AudioControlEvent;

  // Whisper Control
  "whisper-offer": WhisperOfferEvent;
  "whisper-answer": WhisperAnswerEvent;
  "whisper-ice": WhisperIceCandidateEvent;
}

/**
 * 🔹 Generic Data Message Interface for DataChannel Communication
 */
export interface DataMessageInterface<
  EventType extends keyof MeetupDataChannelEvents = keyof MeetupDataChannelEvents,
> {
  event: EventType;
  data: MeetupDataChannelEvents[EventType];
}
