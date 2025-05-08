import { DataChannelMessage } from "./meetup-data-channel-types";

export interface ParticipantMetadata {
  displayName: string;
  email: string;
  firstName: string;
  lastName: string;
  id: string;
  image: string;
  title: string;
  uid: string;
  userId: string;
}

export interface WhisperInitiatedEvent {
  receiverId: string;
  metadata?: ParticipantMetadata; // or define a specific type
  callerId: string;
}

export interface WhisperOfferEvent {
  offer: RTCSessionDescriptionInit; // Base64-encoded SDP Offer
  participantId?: string;
}

export interface WhisperAnswerEvent {
  answer: RTCSessionDescriptionInit; // Base64-encoded SDP Answer
  participantId?: string;
}

export interface WhisperIceCandidateEvent {
  candidate: RTCIceCandidateInit;
  participantId?: string;
}

export interface WhisperStartEvent {
  participantId: string;
}

export interface WhisperStopEvent {
  participantId: string;
}

export interface WhisperEndEvent {
  participantId?: string;
}

export interface WhisperMessageEvent {
  participantId?: string;
  text?: string;
}

export interface WhisperHangedEvent {
  receiverId: string;
  callerId: string;
}

export interface WhisperAcceptedEvent {
  receiverId: string;
  callerId: string;
}

export interface WhisperRejectedEvent {
  receiverId: string;
  callerId: string;
}

export interface WhisperNotAnsweredEvent {
  receiverId: string;
  callerId: string;
}

export interface MeetupDataChannelWhisperEvents {
  "whisper-offer": WhisperOfferEvent;
  "whisper-answer": WhisperAnswerEvent;
  "whisper-ice": WhisperIceCandidateEvent;
  "whisper-end": WhisperEndEvent;
  "whisper-start": WhisperStartEvent;
  "whisper-stop": WhisperStopEvent;
  "whisper-message": WhisperMessageEvent;
  "whisper-initiated": WhisperInitiatedEvent;
  "whisper-hanged": WhisperHangedEvent;
  "whisper-accepted": WhisperAcceptedEvent;
  "whisper-rejected": WhisperRejectedEvent;
  "whisper-not-answered": WhisperNotAnsweredEvent;
}

export type MeetupDataChannelEventsWhisperMessage = {
  [K in keyof MeetupDataChannelWhisperEvents]: DataChannelMessage<
    MeetupDataChannelWhisperEvents[K]
  >;
};

/**
 * 🔹 Generic Data Message Interface for DataChannel Communication
 */
export type DataMessageWhisperInterface = {
  [K in keyof MeetupDataChannelWhisperEvents]: {
    event: K;
    data: MeetupDataChannelWhisperEvents[K];
  };
}[keyof MeetupDataChannelWhisperEvents];
