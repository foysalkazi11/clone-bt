import { MeetupDataStreamEventsPayload } from "@av-meetup-react/types/meetup-data-stream.types";

export enum MeetupWhisperPusherEventsEnum {
  INITIATED = "INITIATED",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
  NOT_ANSWERED = "NOT_ANSWERED",
  HANGUP = "HANGUP",
  OFFER = "OFFER",
  ANSWER = "ANSWER",
  CANDIDATE = "CANDIDATE",
}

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

export interface WhisperPusherInitiatedEvent {
  meetup: string;
  from: string;
  to: string;
  metadata?: ParticipantMetadata; // or define a specific type
}

export interface WhisperPusherOfferEvent {
  meetup: string;
  from: string;
  to: string;
  offer: RTCSessionDescriptionInit; // Base64-encoded SDP Offer
}

export interface WhisperPusherAnswerEvent {
  meetup: string;
  from: string;
  to: string;
  answer: RTCSessionDescriptionInit; // Base64-encoded SDP Answer
}

export interface WhisperPusherIceCandidateEvent {
  meetup: string;
  from: string;
  to: string;
  candidates: RTCIceCandidateInit[];
}

export interface WhisperPusherHangedEvent {
  meetup: string;
  from: string;
  to: string;
}

export interface WhisperPusherAcceptedEvent {
  meetup: string;
  from: string;
  to: string;
  offer?: RTCSessionDescriptionInit; // Base64-encoded SDP Offer
}

export interface WhisperPusherRejectedEvent {
  meetup: string;
  from: string;
  to: string;
}

export interface WhisperPusherAcceptedEvent {
  meetup: string;
  from: string;
  to: string;
}

export interface WhisperPusherRejectedEvent {
  meetup: string;
  from: string;
  to: string;
}

export interface WhisperPusherNotAnsweredEvent {
  meetup: string;
  from: string;
  to: string;
}

export interface MeetupWhisperPusherEvents {
  [MeetupWhisperPusherEventsEnum.OFFER]: WhisperPusherOfferEvent;
  [MeetupWhisperPusherEventsEnum.ANSWER]: WhisperPusherAnswerEvent;
  [MeetupWhisperPusherEventsEnum.CANDIDATE]: WhisperPusherIceCandidateEvent;
  [MeetupWhisperPusherEventsEnum.INITIATED]: WhisperPusherInitiatedEvent;
  [MeetupWhisperPusherEventsEnum.HANGUP]: WhisperPusherHangedEvent;
  [MeetupWhisperPusherEventsEnum.ACCEPTED]: WhisperPusherAcceptedEvent;
  [MeetupWhisperPusherEventsEnum.REJECTED]: WhisperPusherRejectedEvent;
  [MeetupWhisperPusherEventsEnum.NOT_ANSWERED]: WhisperPusherNotAnsweredEvent;
}
