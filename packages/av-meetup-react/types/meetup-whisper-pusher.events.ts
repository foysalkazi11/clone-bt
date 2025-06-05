export enum MeetupWhisperPusherEventsEnum {
  INITIATED = "INITIATED",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
  NOT_ANSWERED = "NOT_ANSWERED",
  HANGUP = "HANGUP",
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
  room: string;
  from: string;
  to: string;
  metadata?: ParticipantMetadata; // or define a specific type
  token: string;
  serverUri: string;
}

export interface WhisperPusherHangedEvent {
  room: string;
  from: string;
  to: string;
}

export interface WhisperPusherAcceptedEvent {
  room: string;
  from: string;
  to: string;
  token: string;
  serverUri: string;
}

export interface WhisperPusherRejectedEvent {
  room: string;
  from: string;
  to: string;
}

export interface WhisperPusherAcceptedEvent {
  room: string;
  from: string;
  to: string;
}

export interface WhisperPusherRejectedEvent {
  room: string;
  from: string;
  to: string;
}

export interface WhisperPusherNotAnsweredEvent {
  room: string;
  from: string;
  to: string;
}

export interface MeetupWhisperPusherEvents {
  [MeetupWhisperPusherEventsEnum.INITIATED]: WhisperPusherInitiatedEvent;
  [MeetupWhisperPusherEventsEnum.HANGUP]: WhisperPusherHangedEvent;
  [MeetupWhisperPusherEventsEnum.ACCEPTED]: WhisperPusherAcceptedEvent;
  [MeetupWhisperPusherEventsEnum.REJECTED]: WhisperPusherRejectedEvent;
  [MeetupWhisperPusherEventsEnum.NOT_ANSWERED]: WhisperPusherNotAnsweredEvent;
}

export interface MeetupWhisperPusherEventsEmitter {
  [MeetupWhisperPusherEventsEnum.INITIATED]: Omit<
    WhisperPusherInitiatedEvent,
    "serverUri" | "token"
  >;
  [MeetupWhisperPusherEventsEnum.HANGUP]: WhisperPusherHangedEvent;
  [MeetupWhisperPusherEventsEnum.ACCEPTED]: Omit<
    WhisperPusherAcceptedEvent,
    "serverUri" | "token"
  >;
  [MeetupWhisperPusherEventsEnum.REJECTED]: WhisperPusherRejectedEvent;
  [MeetupWhisperPusherEventsEnum.NOT_ANSWERED]: WhisperPusherNotAnsweredEvent;
}
