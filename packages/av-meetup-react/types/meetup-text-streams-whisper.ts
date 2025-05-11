import {
  MeetupTextStreamTopics,
  TextStreamPayload,
} from "@av-meetup-react/types/meetup-text-stream.types";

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
  callerIdentity: string;
  receiverIdentity: string;
  metadata?: ParticipantMetadata; // or define a specific type
}

export interface WhisperOfferEvent {
  offer: RTCSessionDescriptionInit; // Base64-encoded SDP Offer
}

export interface WhisperAnswerEvent {
  answer: RTCSessionDescriptionInit; // Base64-encoded SDP Answer
}

export interface WhisperIceCandidateEvent {
  candidate: RTCIceCandidateInit;
}

export interface WhisperMessageEvent {
  text?: string;
}

export interface WhisperHangedEvent {
  participantId: string;
}

export interface WhisperAcceptedEvent {
  participantId: string;
}

export interface WhisperRejectedEvent {
  participantId: string;
}

export interface WhisperAcceptedEvent {
  participantId: string;
}

export interface WhisperRejectedEvent {
  participantId: string;
}

export interface WhisperNotAnsweredEvent {
  participantId: string;
}

export interface MeetupTextStreamWhisperEvents {
  offer: WhisperOfferEvent;
  answer: WhisperAnswerEvent;
  candidate: WhisperIceCandidateEvent;
  message: WhisperMessageEvent;
  initiated: WhisperInitiatedEvent;
  hanged: WhisperHangedEvent;
  accepted: WhisperAcceptedEvent;
  rejected: WhisperRejectedEvent;
  "not-answered": WhisperNotAnsweredEvent;
}

export type MeetupDataChannelEventsWhisperMessage = {
  [K in keyof MeetupTextStreamWhisperEvents]: TextStreamPayload<
    MeetupTextStreamWhisperEvents[K]
  >;
};

export interface MeetupTextStreamEvents {
  [MeetupTextStreamTopics.WhisperEvents]: MeetupDataChannelEventsWhisperMessage;
}

export type TextStreamWhisperInterface = {
  [K in keyof MeetupTextStreamWhisperEvents]: {
    event: K;
    data: MeetupTextStreamWhisperEvents[K];
  };
}[keyof MeetupTextStreamWhisperEvents];
