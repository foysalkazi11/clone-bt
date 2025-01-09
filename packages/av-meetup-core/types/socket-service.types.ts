import type { Socket } from "socket.io-client";

export interface RequestToJoinMeetup {
  meetup: string;
  email: string;
}

export interface AcceptRequestToJoinMeetup {
  to: string;
  meetup: string;
  email: string;
}

export interface DenyRequestToJoinMeetup {
  to: string;
  meetup: string;
  email: string;
}

export interface MeetupJoinRequest extends RequestToJoinMeetup {
  uuid: string;
  from: string;
  firstName: string;
  lastName: string;
  image: string;
  displayName: string;
}

export interface MeetupJoinRequestAccepted {
  uuid: string;
}

export interface MeetupJoinRequestDenied {
  uuid: string;
}

export interface MeetupSocketEmitter {
  "request-to-join": (...args: RequestToJoinMeetup[]) => void;
  "accept-request-to-join": (...args: AcceptRequestToJoinMeetup[]) => void;
  "deny-request-to-join": (...args: DenyRequestToJoinMeetup[]) => void;
}

export interface MeetupSocketListener {
  "join-request": (...args: MeetupJoinRequest[]) => void;
  "join-request-accepted": (...args: MeetupJoinRequestAccepted[]) => void;
  "join-request-denied": (...args: MeetupJoinRequestDenied[]) => void;
}

export type MeetupSocketServiceType = Socket<
  MeetupSocketListener,
  MeetupSocketEmitter
>;
