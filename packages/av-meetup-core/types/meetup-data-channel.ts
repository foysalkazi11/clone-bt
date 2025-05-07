interface ParticipantPermissions {
  _id: string;
  type: string;
  role: string;
  roleType: string;
  canAddParticipants: boolean;
  canManageParticipants?: boolean;
  canRecord?: boolean;
  [key: string]: any; // Optional: extend with more dynamic permissions if needed
}

export interface ParticipantMetadata {
  displayName: string;
  email: string;
  firstName: string;
  lastName: string;
  id: string;
  image: string;
  isPaused: boolean;
  isPinned: boolean;
  permissions: ParticipantPermissions;
  role: string;
  title: string;
  uid: string;
  userId: string;
}


export interface WhisperInitiated {
  receiverId: string;
  metadata?: ParticipantMetadata; // or define a specific type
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
