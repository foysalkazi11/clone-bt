export interface WhisperInitiated {
  receiverId: string;
  metadata?: Record<string, any>; // or define a specific type
  callerId: string;
}

export interface WhisperAccepted {
  receiverId: string;
  callerId: string;
}

export interface WhisperRejected {
  receiverId: string;
  callerId: string;
}

export interface WhisperHanged {
  receiverId: string;
  callerId: string;
}

export interface WhisperNotAnswered {
  receiverId: string;
  callerId: string;
}

export interface WhisperDataChannel {
  accepted: WhisperAccepted;
  rejected: WhisperRejected;
  hanged: WhisperHanged;
  "not-answered": WhisperNotAnswered;
  initiated: WhisperInitiated;
}

export interface MeetupDataChannels {
  whisper: WhisperDataChannel;
}

export type MeetupEventsOfDataChannel<
  Events extends MeetupDataChannels,
  Channel extends keyof Events,
> = Events[Channel] extends Record<string, any> ? Events[Channel] : never;
