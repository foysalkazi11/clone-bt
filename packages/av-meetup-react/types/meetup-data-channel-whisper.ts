import { DataChannelMessage } from "./meetup-data-channel-types";

/**
 * 🔹 Whisper Control Actions Enum
 */
export enum WhisperControlActions {
  Offer = "offer",
  Answer = "answer",
  IceCandidate = "ice-candidate",
  End = "end",
  Start = "whisper-start",
  Stop = "whisper-stop",
}

/**
 * 🔹 Whisper Control Events Interfaces (Updated with participantId)
 */
export interface WhisperOfferEvent {
  action: WhisperControlActions.Offer;
  offer: string; // Base64-encoded SDP Offer
  participantId?: string;
}

export interface WhisperAnswerEvent {
  action: WhisperControlActions.Answer;
  answer: string; // Base64-encoded SDP Answer
  participantId?: string;
}

export interface WhisperIceCandidateEvent {
  action: WhisperControlActions.IceCandidate;
  candidate: RTCIceCandidateInit;
  participantId?: string;
}

/**
 * 🔹 Whisper Start Event Interface
 */
export interface WhisperStartEvent {
  action: WhisperControlActions.Start;
  targetId: string; // The participant to whisper with
}

/**
 * 🔹 Whisper Stop Event Interface
 */
export interface WhisperStopEvent {
  action: WhisperControlActions.Stop;
}

/**
 * 🔹 Whisper End Event Interface
 */
export interface WhisperEndEvent {
  action: WhisperControlActions.End;
  participantId?: string;
}

/**
 * 🔹 Main Data Channel Events Interface (Merged)
 */
export interface MeetupDataChannelwhisperEvents {
  "whisper-offer": WhisperOfferEvent;
  "whisper-answer": WhisperAnswerEvent;
  "whisper-ice": WhisperIceCandidateEvent;
  "whisper-end": WhisperEndEvent;
  "whisper-start": WhisperStartEvent;
  "whisper-stop": WhisperStopEvent;
}

export type MeetupDataChannelEventswhisperMessage = {
  [K in keyof MeetupDataChannelwhisperEvents]: DataChannelMessage<
    MeetupDataChannelwhisperEvents[K]
  >;
};

/**
 * 🔹 Generic Data Message Interface for DataChannel Communication
 */
export interface DataMessagewhisperInterface<
  EventType extends
    keyof MeetupDataChannelwhisperEvents = keyof MeetupDataChannelwhisperEvents,
> {
  event: EventType;
  data: MeetupDataChannelwhisperEvents[EventType];
}
